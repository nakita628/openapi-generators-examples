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

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getWellKnownJwksJsonQueryKey() {
  return ['.well-known', '/.well-known/jwks.json'] as const
}

export function getWellKnownJwksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownJwksJsonQueryKey>
  >({
    queryKey: getWellKnownJwksJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['jwks.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellKnownOpenidConfigurationQueryKey() {
  return ['.well-known', '/.well-known/openid-configuration'] as const
}

export function getWellKnownOpenidConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownOpenidConfigurationQueryKey>
  >({
    queryKey: getWellKnownOpenidConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['openid-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOpenidConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWellKnownOpenidConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['openid-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOpenidConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['openid-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWellKnownOpenidConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiApiKeyMutationKey() {
  return ['api', '/api/api-key', 'POST'] as const
}

export function getPostApiApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['api-key']['post']>[0]
      options?: Parameters<(typeof client.api)['api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['api-key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['api-key']['post']>[0]
          options?: Parameters<(typeof client.api)['api-key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiApiKeyKeyIdQueryKey(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return ['api', '/api/api-key/{keyId}', params] as const
}

export function getApiApiKeyKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['api-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiApiKeyKeyIdQueryKey>
  >({
    queryKey: getApiApiKeyKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['api-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiApiKeyKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApiKeyKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['api-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiApiKeyKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiApiKeyKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApiKeyKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['api-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiApiKeyKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiApiKeyKeyIdMutationKey() {
  return ['api', '/api/api-key/{keyId}', 'PUT'] as const
}

export function getPutApiApiKeyKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['api-key'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['api-key']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiApiKeyKeyIdMutationKey() {
  return ['api', '/api/api-key/{keyId}', 'POST'] as const
}

export function getPostApiApiKeyKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['api-key'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['api-key']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiApiKeyKeyIdMutationKey() {
  return ['api', '/api/api-key/{keyId}', 'DELETE'] as const
}

export function getDeleteApiApiKeyKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['api-key'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['api-key']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiApiKeyKeyIdMutationKey() {
  return ['api', '/api/api-key/{keyId}', 'PATCH'] as const
}

export function getPatchApiApiKeyKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['api-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['api-key'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiApiKeyKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['api-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['api-key']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['api-key']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiApplicationQueryKey(
  options?: Parameters<typeof client.api.application.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/application', keyArgs] as const
}

export function getApiApplicationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(options?: Parameters<typeof client.api.application.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationQueryKey>
  >({
    queryKey: getApiApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplication<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiApplication<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiApplicationMutationKey() {
  return ['api', '/api/application', 'POST'] as const
}

export function getPostApiApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.application.post>[0]
      options?: Parameters<typeof client.api.application.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.application.post>[0]
          options?: Parameters<typeof client.api.application.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiApplicationSearchMutationKey() {
  return ['api', '/api/application/search', 'POST'] as const
}

export function getPostApiApplicationSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.application.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.application.search.post>[0]
      options?: Parameters<typeof client.api.application.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.application.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.application.search.post>[0]
          options?: Parameters<typeof client.api.application.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiApplicationApplicationIdQueryKey(
  params: Parameters<typeof client.api.application>[0],
) {
  return ['api', '/api/application/{applicationId}', params] as const
}

export function getApiApplicationApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: Parameters<ReturnType<typeof client.api.application>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationApplicationIdQueryKey>
  >({
    queryKey: getApiApplicationApplicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .application(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplicationApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiApplicationApplicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiApplicationApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiApplicationApplicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiApplicationApplicationIdMutationKey() {
  return ['api', '/api/application/{applicationId}', 'PUT'] as const
}

export function getPutApiApplicationApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.application>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiApplicationApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.application>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiApplicationApplicationIdMutationOptions<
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

export function getPostApiApplicationApplicationIdMutationKey() {
  return ['api', '/api/application/{applicationId}', 'POST'] as const
}

export function getPostApiApplicationApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.application>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.application>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationApplicationIdMutationOptions<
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

export function getDeleteApiApplicationApplicationIdMutationKey() {
  return ['api', '/api/application/{applicationId}', 'DELETE'] as const
}

export function getDeleteApiApplicationApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiApplicationApplicationIdMutationOptions<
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

export function getPatchApiApplicationApplicationIdMutationKey() {
  return ['api', '/api/application/{applicationId}', 'PATCH'] as const
}

export function getPatchApiApplicationApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.application>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiApplicationApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiApplicationApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.application>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiApplicationApplicationIdMutationOptions<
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

export function getApiApplicationApplicationIdOauthConfigurationQueryKey(
  params: Parameters<typeof client.api.application>[0],
) {
  return ['api', '/api/application/{applicationId}/oauth-configuration', params] as const
}

export function getApiApplicationApplicationIdOauthConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: Parameters<ReturnType<typeof client.api.application>['oauth-configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationApplicationIdOauthConfigurationQueryKey>
  >({
    queryKey: getApiApplicationApplicationIdOauthConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .application(params)
        ['oauth-configuration'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplicationApplicationIdOauthConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdOauthConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['oauth-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiApplicationApplicationIdOauthConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiApplicationApplicationIdOauthConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.application>['oauth-configuration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdOauthConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['oauth-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiApplicationApplicationIdOauthConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiApplicationApplicationIdRoleMutationKey() {
  return ['api', '/api/application/{applicationId}/role', 'POST'] as const
}

export function getPostApiApplicationApplicationIdRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.application>['role']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['role']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationApplicationIdRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).role.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationApplicationIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['role']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.application>['role']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['role']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationApplicationIdRoleMutationOptions<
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

export function getPutApiApplicationApplicationIdRoleRoleIdMutationKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'PUT'] as const
}

export function getPutApiApplicationApplicationIdRoleRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiApplicationApplicationIdRoleRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).role(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['put']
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
  const mutationDefaults = getPutApiApplicationApplicationIdRoleRoleIdMutationOptions<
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

export function getPostApiApplicationApplicationIdRoleRoleIdMutationKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'POST'] as const
}

export function getPostApiApplicationApplicationIdRoleRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationApplicationIdRoleRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).role(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['post']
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
  const mutationDefaults = getPostApiApplicationApplicationIdRoleRoleIdMutationOptions<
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

export function getDeleteApiApplicationApplicationIdRoleRoleIdMutationKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'DELETE'] as const
}

export function getDeleteApiApplicationApplicationIdRoleRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationApplicationIdRoleRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .application(params)
        .role(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['delete']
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
  const mutationDefaults = getDeleteApiApplicationApplicationIdRoleRoleIdMutationOptions<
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

export function getPatchApiApplicationApplicationIdRoleRoleIdMutationKey() {
  return ['api', '/api/application/{applicationId}/role/{roleId}', 'PATCH'] as const
}

export function getPatchApiApplicationApplicationIdRoleRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiApplicationApplicationIdRoleRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .application(params)
        .role(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiApplicationApplicationIdRoleRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['role']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['role']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['role']>['patch']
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
  const mutationDefaults = getPatchApiApplicationApplicationIdRoleRoleIdMutationOptions<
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

export function getPostApiApplicationApplicationIdScopeMutationKey() {
  return ['api', '/api/application/{applicationId}/scope', 'POST'] as const
}

export function getPostApiApplicationApplicationIdScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.application>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationApplicationIdScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).scope.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationApplicationIdScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.application>['scope']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.application>['scope']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiApplicationApplicationIdScopeMutationOptions<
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

export function getApiApplicationApplicationIdScopeScopeIdQueryKey(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', params, params2] as const
}

export function getApiApplicationApplicationIdScopeScopeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiApplicationApplicationIdScopeScopeIdQueryKey>
  >({
    queryKey: getApiApplicationApplicationIdScopeScopeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .application(params)
        .scope(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiApplicationApplicationIdScopeScopeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdScopeScopeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiApplicationApplicationIdScopeScopeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiApplicationApplicationIdScopeScopeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiApplicationApplicationIdScopeScopeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiApplicationApplicationIdScopeScopeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiApplicationApplicationIdScopeScopeIdMutationKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'PUT'] as const
}

export function getPutApiApplicationApplicationIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiApplicationApplicationIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(params).scope(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['put']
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
  const mutationDefaults = getPutApiApplicationApplicationIdScopeScopeIdMutationOptions<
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

export function getPostApiApplicationApplicationIdScopeScopeIdMutationKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'POST'] as const
}

export function getPostApiApplicationApplicationIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationApplicationIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .application(params)
        .scope(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['post']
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
  const mutationDefaults = getPostApiApplicationApplicationIdScopeScopeIdMutationOptions<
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

export function getDeleteApiApplicationApplicationIdScopeScopeIdMutationKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'DELETE'] as const
}

export function getDeleteApiApplicationApplicationIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationApplicationIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .application(params)
        .scope(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['delete']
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
  const mutationDefaults = getDeleteApiApplicationApplicationIdScopeScopeIdMutationOptions<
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

export function getPatchApiApplicationApplicationIdScopeScopeIdMutationKey() {
  return ['api', '/api/application/{applicationId}/scope/{scopeId}', 'PATCH'] as const
}

export function getPatchApiApplicationApplicationIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiApplicationApplicationIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .application(params)
        .scope(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiApplicationApplicationIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.application>[0],
  params2: Parameters<ReturnType<typeof client.api.application>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.application>['scope']>['patch']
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
  const mutationDefaults = getPatchApiApplicationApplicationIdScopeScopeIdMutationOptions<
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

export function getApiCimdDomainQueryKey() {
  return ['api', '/api/cimd/domain'] as const
}

export function getApiCimdDomainQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cimd.domain.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCimdDomainQueryKey>
  >({
    queryKey: getApiCimdDomainQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cimd.domain.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCimdDomain<
  TData = Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cimd.domain.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCimdDomainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCimdDomain<
  TData = Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cimd.domain.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cimd.domain.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCimdDomainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCimdDomainMutationKey() {
  return ['api', '/api/cimd/domain', 'POST'] as const
}

export function getPostApiCimdDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cimd.domain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cimd.domain.post>[0]
      options?: Parameters<typeof client.api.cimd.domain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cimd.domain.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cimd.domain.post>[0]
          options?: Parameters<typeof client.api.cimd.domain.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCimdDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiCimdDomainSearchMutationKey() {
  return ['api', '/api/cimd/domain/search', 'POST'] as const
}

export function getPostApiCimdDomainSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cimd.domain.search.post>[0]
      options?: Parameters<typeof client.api.cimd.domain.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdDomainSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdDomainSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cimd.domain.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cimd.domain.search.post>[0]
          options?: Parameters<typeof client.api.cimd.domain.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCimdDomainSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCimdDomainDomainIdQueryKey(
  params: Parameters<typeof client.api.cimd.domain>[0],
) {
  return ['api', '/api/cimd/domain/{domainId}', params] as const
}

export function getApiCimdDomainDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: Parameters<ReturnType<typeof client.api.cimd.domain>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCimdDomainDomainIdQueryKey>
  >({
    queryKey: getApiCimdDomainDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cimd
        .domain(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCimdDomainDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cimd.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCimdDomainDomainIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCimdDomainDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cimd.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCimdDomainDomainIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCimdDomainDomainIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'PUT'] as const
}

export function getPutApiCimdDomainDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.domain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCimdDomainDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.domain>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCimdDomainDomainIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCimdDomainDomainIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'POST'] as const
}

export function getPostApiCimdDomainDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.domain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdDomainDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.domain>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCimdDomainDomainIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiCimdDomainDomainIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'DELETE'] as const
}

export function getDeleteApiCimdDomainDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.domain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCimdDomainDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.domain>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCimdDomainDomainIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCimdDomainDomainIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}', 'PATCH'] as const
}

export function getPatchApiCimdDomainDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.domain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCimdDomainDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCimdDomainDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.domain>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCimdDomainDomainIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiCimdDomainDomainIdScopeMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope', 'POST'] as const
}

export function getPostApiCimdDomainDomainIdScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.domain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdDomainDomainIdScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).scope.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdDomainDomainIdScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCimdDomainDomainIdScopeMutationOptions<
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

export function getApiCimdDomainDomainIdScopeScopeIdQueryKey(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', params, params2] as const
}

export function getApiCimdDomainDomainIdScopeScopeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCimdDomainDomainIdScopeScopeIdQueryKey>
  >({
    queryKey: getApiCimdDomainDomainIdScopeScopeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cimd
        .domain(params)
        .scope(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCimdDomainDomainIdScopeScopeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainDomainIdScopeScopeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCimdDomainDomainIdScopeScopeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCimdDomainDomainIdScopeScopeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdDomainDomainIdScopeScopeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCimdDomainDomainIdScopeScopeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCimdDomainDomainIdScopeScopeIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'PUT'] as const
}

export function getPutApiCimdDomainDomainIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCimdDomainDomainIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.domain(params).scope(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['put']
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
  const mutationDefaults = getPutApiCimdDomainDomainIdScopeScopeIdMutationOptions<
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

export function getPostApiCimdDomainDomainIdScopeScopeIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'POST'] as const
}

export function getPostApiCimdDomainDomainIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdDomainDomainIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd
        .domain(params)
        .scope(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['post']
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
  const mutationDefaults = getPostApiCimdDomainDomainIdScopeScopeIdMutationOptions<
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

export function getDeleteApiCimdDomainDomainIdScopeScopeIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'DELETE'] as const
}

export function getDeleteApiCimdDomainDomainIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCimdDomainDomainIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd
        .domain(params)
        .scope(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['delete']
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
  const mutationDefaults = getDeleteApiCimdDomainDomainIdScopeScopeIdMutationOptions<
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

export function getPatchApiCimdDomainDomainIdScopeScopeIdMutationKey() {
  return ['api', '/api/cimd/domain/{domainId}/scope/{scopeId}', 'PATCH'] as const
}

export function getPatchApiCimdDomainDomainIdScopeScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCimdDomainDomainIdScopeScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd
        .domain(params)
        .scope(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCimdDomainDomainIdScopeScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.domain>[0],
  params2: Parameters<ReturnType<typeof client.api.cimd.domain>['scope']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.cimd.domain>['scope']>['patch']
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
  const mutationDefaults = getPatchApiCimdDomainDomainIdScopeScopeIdMutationOptions<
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

export function getPostApiCimdRegistrationSearchMutationKey() {
  return ['api', '/api/cimd/registration/search', 'POST'] as const
}

export function getPostApiCimdRegistrationSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.cimd.registration.search.post>[0]
      options?: Parameters<typeof client.api.cimd.registration.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCimdRegistrationSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.registration.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCimdRegistrationSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.cimd.registration.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.cimd.registration.search.post>[0]
          options?: Parameters<typeof client.api.cimd.registration.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCimdRegistrationSearchMutationOptions<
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

export function getApiCimdRegistrationRegistrationIdQueryKey(
  params: Parameters<typeof client.api.cimd.registration>[0],
) {
  return ['api', '/api/cimd/registration/{registrationId}', params] as const
}

export function getApiCimdRegistrationRegistrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: Parameters<ReturnType<typeof client.api.cimd.registration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCimdRegistrationRegistrationIdQueryKey>
  >({
    queryKey: getApiCimdRegistrationRegistrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cimd
        .registration(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCimdRegistrationRegistrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdRegistrationRegistrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cimd.registration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCimdRegistrationRegistrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCimdRegistrationRegistrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCimdRegistrationRegistrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cimd.registration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCimdRegistrationRegistrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiCimdRegistrationRegistrationIdMutationKey() {
  return ['api', '/api/cimd/registration/{registrationId}', 'DELETE'] as const
}

export function getDeleteApiCimdRegistrationRegistrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cimd.registration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCimdRegistrationRegistrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cimd.registration(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCimdRegistrationRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cimd.registration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cimd.registration>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.cimd.registration>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCimdRegistrationRegistrationIdMutationOptions<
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

export function getApiConnectorQueryKey() {
  return ['api', '/api/connector'] as const
}

export function getApiConnectorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.get>>['error'], null>,
>(options?: Parameters<typeof client.api.connector.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConnectorQueryKey>
  >({
    queryKey: getApiConnectorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.connector.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConnector<
  TData = Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connector.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConnectorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConnector<
  TData = Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.connector.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.connector.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConnectorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiConnectorMutationKey() {
  return ['api', '/api/connector', 'POST'] as const
}

export function getPostApiConnectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.connector.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.connector.post>[0]
      options?: Parameters<typeof client.api.connector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConnector<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.connector.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.connector.post>[0]
          options?: Parameters<typeof client.api.connector.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConnectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConnectorConnectorIdQueryKey(
  params: Parameters<typeof client.api.connector>[0],
) {
  return ['api', '/api/connector/{connectorId}', params] as const
}

export function getApiConnectorConnectorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: Parameters<ReturnType<typeof client.api.connector>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConnectorConnectorIdQueryKey>
  >({
    queryKey: getApiConnectorConnectorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .connector(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiConnectorConnectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectorConnectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.connector>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiConnectorConnectorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiConnectorConnectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConnectorConnectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.connector>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiConnectorConnectorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiConnectorConnectorIdMutationKey() {
  return ['api', '/api/connector/{connectorId}', 'PUT'] as const
}

export function getPutApiConnectorConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.connector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.connector>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.connector>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiConnectorConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connector(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.connector>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.connector>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiConnectorConnectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiConnectorConnectorIdMutationKey() {
  return ['api', '/api/connector/{connectorId}', 'POST'] as const
}

export function getPostApiConnectorConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.connector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.connector>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.connector>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConnectorConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connector(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.connector>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.connector>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConnectorConnectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiConnectorConnectorIdMutationKey() {
  return ['api', '/api/connector/{connectorId}', 'DELETE'] as const
}

export function getDeleteApiConnectorConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.connector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.connector>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.connector>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiConnectorConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connector(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.connector>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.connector>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiConnectorConnectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiConnectorConnectorIdMutationKey() {
  return ['api', '/api/connector/{connectorId}', 'PATCH'] as const
}

export function getPatchApiConnectorConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.connector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.connector>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.connector>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConnectorConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.connector(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConnectorConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.connector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.connector>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.connector>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.connector>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiConnectorConnectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiConsentQueryKey() {
  return ['api', '/api/consent'] as const
}

export function getApiConsentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.get>>['error'], null>,
>(options?: Parameters<typeof client.api.consent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsentQueryKey>
  >({
    queryKey: getApiConsentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConsent<
  TData = Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConsentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConsent<
  TData = Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConsentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiConsentMutationKey() {
  return ['api', '/api/consent', 'POST'] as const
}

export function getPostApiConsentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.consent.post>[0]
      options?: Parameters<typeof client.api.consent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.consent.post>[0]
          options?: Parameters<typeof client.api.consent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConsentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsentSearchQueryKey(
  options?: Parameters<typeof client.api.consent.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent/search', keyArgs] as const
}

export function getApiConsentSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.consent.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsentSearchQueryKey>
  >({
    queryKey: getApiConsentSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consent.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConsentSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConsentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConsentSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConsentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiConsentSearchMutationKey() {
  return ['api', '/api/consent/search', 'POST'] as const
}

export function getPostApiConsentSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.consent.search.post>[0]
      options?: Parameters<typeof client.api.consent.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.consent.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.consent.search.post>[0]
          options?: Parameters<typeof client.api.consent.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConsentSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsentConsentIdQueryKey(params: Parameters<typeof client.api.consent>[0]) {
  return ['api', '/api/consent/{consentId}', params] as const
}

export function getApiConsentConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: Parameters<ReturnType<typeof client.api.consent>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsentConsentIdQueryKey>
  >({
    queryKey: getApiConsentConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .consent(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiConsentConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiConsentConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiConsentConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiConsentConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiConsentConsentIdMutationKey() {
  return ['api', '/api/consent/{consentId}', 'PUT'] as const
}

export function getPutApiConsentConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.consent>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiConsentConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.consent>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.consent>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiConsentConsentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiConsentConsentIdMutationKey() {
  return ['api', '/api/consent/{consentId}', 'POST'] as const
}

export function getPostApiConsentConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.consent>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.consent>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.consent>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConsentConsentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiConsentConsentIdMutationKey() {
  return ['api', '/api/consent/{consentId}', 'DELETE'] as const
}

export function getDeleteApiConsentConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.consent>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiConsentConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.consent>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.consent>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiConsentConsentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiConsentConsentIdMutationKey() {
  return ['api', '/api/consent/{consentId}', 'PATCH'] as const
}

export function getPatchApiConsentConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.consent>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConsentConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConsentConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.consent>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.consent>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiConsentConsentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiEmailSendEmailTemplateIdMutationKey() {
  return ['api', '/api/email/send/{emailTemplateId}', 'POST'] as const
}

export function getPostApiEmailSendEmailTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.email.send>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.email.send>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.email.send>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailSendEmailTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.send(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailSendEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.email.send>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.send>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.email.send>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.email.send>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmailSendEmailTemplateIdMutationOptions<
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

export function getApiEmailTemplateQueryKey() {
  return ['api', '/api/email/template'] as const
}

export function getApiEmailTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.email.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.get>>['error'], null>,
>(options?: Parameters<typeof client.api.email.template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmailTemplateQueryKey>
  >({
    queryKey: getApiEmailTemplateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.email.template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.email.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.email.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEmailTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.email.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.email.template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.email.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEmailTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEmailTemplateMutationKey() {
  return ['api', '/api/email/template', 'POST'] as const
}

export function getPostApiEmailTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.email.template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.email.template.post>[0]
      options?: Parameters<typeof client.api.email.template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.email.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.email.template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.email.template.post>[0]
          options?: Parameters<typeof client.api.email.template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmailTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmailTemplatePreviewMutationKey() {
  return ['api', '/api/email/template/preview', 'POST'] as const
}

export function getPostApiEmailTemplatePreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.email.template.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.email.template.preview.post>[0]
      options?: Parameters<typeof client.api.email.template.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailTemplatePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailTemplatePreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.email.template.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.email.template.preview.post>[0]
          options?: Parameters<typeof client.api.email.template.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmailTemplatePreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEmailTemplateSearchMutationKey() {
  return ['api', '/api/email/template/search', 'POST'] as const
}

export function getPostApiEmailTemplateSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.email.template.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.email.template.search.post>[0]
      options?: Parameters<typeof client.api.email.template.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailTemplateSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailTemplateSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.email.template.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.email.template.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.email.template.search.post>[0]
          options?: Parameters<typeof client.api.email.template.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmailTemplateSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEmailTemplateEmailTemplateIdQueryKey(
  params: Parameters<typeof client.api.email.template>[0],
) {
  return ['api', '/api/email/template/{emailTemplateId}', params] as const
}

export function getApiEmailTemplateEmailTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: Parameters<ReturnType<typeof client.api.email.template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmailTemplateEmailTemplateIdQueryKey>
  >({
    queryKey: getApiEmailTemplateEmailTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.email
        .template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEmailTemplateEmailTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmailTemplateEmailTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.email.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEmailTemplateEmailTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEmailTemplateEmailTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEmailTemplateEmailTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.email.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEmailTemplateEmailTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiEmailTemplateEmailTemplateIdMutationKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'PUT'] as const
}

export function getPutApiEmailTemplateEmailTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.email.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.email.template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.email.template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiEmailTemplateEmailTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.email.template>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.email.template>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiEmailTemplateEmailTemplateIdMutationOptions<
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

export function getPostApiEmailTemplateEmailTemplateIdMutationKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'POST'] as const
}

export function getPostApiEmailTemplateEmailTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.email.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.email.template>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.email.template>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEmailTemplateEmailTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.email.template>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.email.template>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEmailTemplateEmailTemplateIdMutationOptions<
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

export function getDeleteApiEmailTemplateEmailTemplateIdMutationKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'DELETE'] as const
}

export function getDeleteApiEmailTemplateEmailTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.email.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEmailTemplateEmailTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.email.template>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiEmailTemplateEmailTemplateIdMutationOptions<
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

export function getPatchApiEmailTemplateEmailTemplateIdMutationKey() {
  return ['api', '/api/email/template/{emailTemplateId}', 'PATCH'] as const
}

export function getPatchApiEmailTemplateEmailTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.email.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.email.template>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.email.template>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEmailTemplateEmailTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.email.template(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEmailTemplateEmailTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.email.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.email.template>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.email.template>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.email.template>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiEmailTemplateEmailTemplateIdMutationOptions<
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

export function getPostApiEntityMutationKey() {
  return ['api', '/api/entity', 'POST'] as const
}

export function getPostApiEntityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.entity.post>[0]
      options?: Parameters<typeof client.api.entity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.entity.post>[0]
          options?: Parameters<typeof client.api.entity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntityGrantSearchQueryKey(
  options?: Parameters<typeof client.api.entity.grant.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/grant/search', keyArgs] as const
}

export function getApiEntityGrantSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entity.grant.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityGrantSearchQueryKey>
  >({
    queryKey: getApiEntityGrantSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entity.grant.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityGrantSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityGrantSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.grant.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntityGrantSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntityGrantSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.grant.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityGrantSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.grant.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntityGrantSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEntityGrantSearchMutationKey() {
  return ['api', '/api/entity/grant/search', 'POST'] as const
}

export function getPostApiEntityGrantSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.grant.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.entity.grant.search.post>[0]
      options?: Parameters<typeof client.api.entity.grant.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityGrantSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.grant.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityGrantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.grant.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.grant.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.entity.grant.search.post>[0]
          options?: Parameters<typeof client.api.entity.grant.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityGrantSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntitySearchQueryKey(
  options?: Parameters<typeof client.api.entity.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/search', keyArgs] as const
}

export function getApiEntitySearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entity.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntitySearchQueryKey>
  >({
    queryKey: getApiEntitySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entity.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntitySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntitySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntitySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntitySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntitySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntitySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiEntitySearchMutationKey() {
  return ['api', '/api/entity/search', 'PUT'] as const
}

export function getPutApiEntitySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.entity.search.put>[0]
      options?: Parameters<typeof client.api.entity.search.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiEntitySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.search.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.search.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.entity.search.put>[0]
          options?: Parameters<typeof client.api.entity.search.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiEntitySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEntitySearchMutationKey() {
  return ['api', '/api/entity/search', 'POST'] as const
}

export function getPostApiEntitySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.entity.search.post>[0]
      options?: Parameters<typeof client.api.entity.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntitySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntitySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.entity.search.post>[0]
          options?: Parameters<typeof client.api.entity.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntitySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntityTypeQueryKey() {
  return ['api', '/api/entity/type'] as const
}

export function getApiEntityTypeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entity.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityTypeQueryKey>
  >({
    queryKey: getApiEntityTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entity.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityType<
  TData = Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntityTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntityType<
  TData = Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntityTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEntityTypeMutationKey() {
  return ['api', '/api/entity/type', 'POST'] as const
}

export function getPostApiEntityTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.entity.type.post>[0]
      options?: Parameters<typeof client.api.entity.type.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityType<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.entity.type.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.entity.type.post>[0]
          options?: Parameters<typeof client.api.entity.type.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntityTypeSearchQueryKey(
  options?: Parameters<typeof client.api.entity.type.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/type/search', keyArgs] as const
}

export function getApiEntityTypeSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entity.type.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.entity.type.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityTypeSearchQueryKey>
  >({
    queryKey: getApiEntityTypeSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entity.type.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityTypeSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.type.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntityTypeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntityTypeSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.type.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entity.type.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntityTypeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEntityTypeSearchMutationKey() {
  return ['api', '/api/entity/type/search', 'POST'] as const
}

export function getPostApiEntityTypeSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.entity.type.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.entity.type.search.post>[0]
      options?: Parameters<typeof client.api.entity.type.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityTypeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityTypeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.entity.type.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.entity.type.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.entity.type.search.post>[0]
          options?: Parameters<typeof client.api.entity.type.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityTypeSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntityTypeEntityTypeIdQueryKey(
  params: Parameters<typeof client.api.entity.type>[0],
) {
  return ['api', '/api/entity/type/{entityTypeId}', params] as const
}

export function getApiEntityTypeEntityTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: Parameters<ReturnType<typeof client.api.entity.type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityTypeEntityTypeIdQueryKey>
  >({
    queryKey: getApiEntityTypeEntityTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entity
        .type(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityTypeEntityTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeEntityTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEntityTypeEntityTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEntityTypeEntityTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityTypeEntityTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEntityTypeEntityTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiEntityTypeEntityTypeIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'PUT'] as const
}

export function getPutApiEntityTypeEntityTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity.type>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity.type>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiEntityTypeEntityTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity.type>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity.type>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiEntityTypeEntityTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiEntityTypeEntityTypeIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'POST'] as const
}

export function getPostApiEntityTypeEntityTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity.type>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity.type>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityTypeEntityTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity.type>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity.type>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityTypeEntityTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiEntityTypeEntityTypeIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'DELETE'] as const
}

export function getDeleteApiEntityTypeEntityTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEntityTypeEntityTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity.type>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiEntityTypeEntityTypeIdMutationOptions<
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

export function getPatchApiEntityTypeEntityTypeIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}', 'PATCH'] as const
}

export function getPatchApiEntityTypeEntityTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEntityTypeEntityTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEntityTypeEntityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity.type>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiEntityTypeEntityTypeIdMutationOptions<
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

export function getPostApiEntityTypeEntityTypeIdPermissionMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission', 'POST'] as const
}

export function getPostApiEntityTypeEntityTypeIdPermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityTypeEntityTypeIdPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity.type(params).permission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityTypeEntityTypeIdPermission<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity.type>['permission']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity.type>['permission']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityTypeEntityTypeIdPermissionMutationOptions<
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

export function getPutApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'PUT'] as const
}

export function getPutApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity
        .type(params)
        .permission(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['put']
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
  const mutationDefaults = getPutApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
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

export function getPostApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'POST'] as const
}

export function getPostApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity
        .type(params)
        .permission(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['post']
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
  const mutationDefaults = getPostApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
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

export function getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'DELETE'] as const
}

export function getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity
        .type(params)
        .permission(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['delete']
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
  const mutationDefaults = getDeleteApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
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

export function getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey() {
  return ['api', '/api/entity/type/{entityTypeId}/permission/{permissionId}', 'PATCH'] as const
}

export function getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity
        .type(params)
        .permission(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEntityTypeEntityTypeIdPermissionPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity.type>[0],
  params2: Parameters<ReturnType<typeof client.api.entity.type>['permission']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.entity.type>['permission']>['patch']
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
  const mutationDefaults = getPatchApiEntityTypeEntityTypeIdPermissionPermissionIdMutationOptions<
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

export function getApiEntityEntityIdQueryKey(params: Parameters<typeof client.api.entity>[0]) {
  return ['api', '/api/entity/{entityId}', params] as const
}

export function getApiEntityEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: Parameters<ReturnType<typeof client.api.entity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityEntityIdQueryKey>
  >({
    queryKey: getApiEntityEntityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .entity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntityEntityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntityEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityEntityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntityEntityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiEntityEntityIdMutationKey() {
  return ['api', '/api/entity/{entityId}', 'PUT'] as const
}

export function getPutApiEntityEntityIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiEntityEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiEntityEntityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiEntityEntityIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEntityEntityIdMutationKey() {
  return ['api', '/api/entity/{entityId}', 'POST'] as const
}

export function getPostApiEntityEntityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityEntityIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiEntityEntityIdMutationKey() {
  return ['api', '/api/entity/{entityId}', 'DELETE'] as const
}

export function getDeleteApiEntityEntityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.entity>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEntityEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.entity>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiEntityEntityIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiEntityEntityIdMutationKey() {
  return ['api', '/api/entity/{entityId}', 'PATCH'] as const
}

export function getPatchApiEntityEntityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiEntityEntityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiEntityEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiEntityEntityIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEntityEntityIdGrantQueryKey(
  params: Parameters<typeof client.api.entity>[0],
  options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entity/{entityId}/grant', params, keyArgs] as const
}

export function getApiEntityEntityIdGrantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntityEntityIdGrantQueryKey>
  >({
    queryKey: getApiEntityEntityIdGrantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .entity(params)
        .grant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntityEntityIdGrant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityEntityIdGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEntityEntityIdGrantQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEntityEntityIdGrant<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntityEntityIdGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.entity>['grant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEntityEntityIdGrantQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiEntityEntityIdGrantMutationKey() {
  return ['api', '/api/entity/{entityId}/grant', 'POST'] as const
}

export function getPostApiEntityEntityIdGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEntityEntityIdGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).grant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['grant']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEntityEntityIdGrantMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiEntityEntityIdGrantMutationKey() {
  return ['api', '/api/entity/{entityId}/grant', 'DELETE'] as const
}

export function getDeleteApiEntityEntityIdGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.entity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiEntityEntityIdGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.entity(params).grant.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiEntityEntityIdGrant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.entity>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.entity>['grant']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.entity>['grant']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiEntityEntityIdGrantMutationOptions<TError, TOnMutateResult>(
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

export function getApiFormQueryKey() {
  return ['api', '/api/form'] as const
}

export function getApiFormQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.get>>['error'], null>,
>(options?: Parameters<typeof client.api.form.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFormQueryKey>
  >({
    queryKey: getApiFormQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.form.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiForm<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.form.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFormQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiForm<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.form.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFormQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiFormMutationKey() {
  return ['api', '/api/form', 'POST'] as const
}

export function getPostApiFormMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.form.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.form.post>[0]
      options?: Parameters<typeof client.api.form.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiForm<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.form.post>[0]
          options?: Parameters<typeof client.api.form.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFormFieldQueryKey() {
  return ['api', '/api/form/field'] as const
}

export function getApiFormFieldQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.get>>['error'], null>,
>(options?: Parameters<typeof client.api.form.field.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFormFieldQueryKey>
  >({
    queryKey: getApiFormFieldQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.form.field.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiFormField<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.form.field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFormFieldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFormField<
  TData = Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.field.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.form.field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFormFieldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiFormFieldMutationKey() {
  return ['api', '/api/form/field', 'POST'] as const
}

export function getPostApiFormFieldMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.form.field.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.form.field.post>[0]
      options?: Parameters<typeof client.api.form.field.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFormFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.field.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFormField<
  TError = Exclude<Awaited<ReturnType<typeof client.api.form.field.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.form.field.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.form.field.post>[0]
          options?: Parameters<typeof client.api.form.field.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFormFieldMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFormFieldFieldIdQueryKey(
  params: Parameters<typeof client.api.form.field>[0],
) {
  return ['api', '/api/form/field/{fieldId}', params] as const
}

export function getApiFormFieldFieldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: Parameters<ReturnType<typeof client.api.form.field>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFormFieldFieldIdQueryKey>
  >({
    queryKey: getApiFormFieldFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.form
        .field(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFormFieldFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFieldFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.form.field>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiFormFieldFieldIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiFormFieldFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFieldFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.form.field>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiFormFieldFieldIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiFormFieldFieldIdMutationKey() {
  return ['api', '/api/form/field/{fieldId}', 'PUT'] as const
}

export function getPutApiFormFieldFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form.field>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form.field>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.form.field>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiFormFieldFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.field(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form.field>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.form.field>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiFormFieldFieldIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFormFieldFieldIdMutationKey() {
  return ['api', '/api/form/field/{fieldId}', 'POST'] as const
}

export function getPostApiFormFieldFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form.field>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form.field>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.form.field>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFormFieldFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.field(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form.field>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.form.field>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFormFieldFieldIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiFormFieldFieldIdMutationKey() {
  return ['api', '/api/form/field/{fieldId}', 'DELETE'] as const
}

export function getDeleteApiFormFieldFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form.field>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFormFieldFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.field(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.form.field>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiFormFieldFieldIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiFormFieldFieldIdMutationKey() {
  return ['api', '/api/form/field/{fieldId}', 'PATCH'] as const
}

export function getPatchApiFormFieldFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form.field>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form.field>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.form.field>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiFormFieldFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form.field(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiFormFieldFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form.field>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form.field>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form.field>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.form.field>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiFormFieldFieldIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiFormFormIdQueryKey(params: Parameters<typeof client.api.form>[0]) {
  return ['api', '/api/form/{formId}', params] as const
}

export function getApiFormFormIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: Parameters<ReturnType<typeof client.api.form>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFormFormIdQueryKey>
  >({
    queryKey: getApiFormFormIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .form(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFormFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.form>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFormFormIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFormFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFormFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.form>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFormFormIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiFormFormIdMutationKey() {
  return ['api', '/api/form/{formId}', 'PUT'] as const
}

export function getPutApiFormFormIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.form>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiFormFormIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.form>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiFormFormIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFormFormIdMutationKey() {
  return ['api', '/api/form/{formId}', 'POST'] as const
}

export function getPostApiFormFormIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.form>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFormFormIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.form>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFormFormIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiFormFormIdMutationKey() {
  return ['api', '/api/form/{formId}', 'DELETE'] as const
}

export function getDeleteApiFormFormIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.form>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.form>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFormFormIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFormFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.form>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.form>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiFormFormIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiFormFormIdMutationKey() {
  return ['api', '/api/form/{formId}', 'PATCH'] as const
}

export function getPatchApiFormFormIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.form>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.form>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.form>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiFormFormIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.form(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiFormFormId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.form>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.form>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.form>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.form>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiFormFormIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGroupQueryKey() {
  return ['api', '/api/group'] as const
}

export function getApiGroupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.get>>['error'], null>,
>(options?: Parameters<typeof client.api.group.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupQueryKey>
  >({
    queryKey: getApiGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGroup<
  TData = Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGroup<
  TData = Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiGroupMutationKey() {
  return ['api', '/api/group', 'POST'] as const
}

export function getPostApiGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.post>[0]
      options?: Parameters<typeof client.api.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.post>[0]
          options?: Parameters<typeof client.api.group.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiGroupMemberMutationKey() {
  return ['api', '/api/group/member', 'PUT'] as const
}

export function getPutApiGroupMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.member.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.member.put>[0]
      options?: Parameters<typeof client.api.group.member.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiGroupMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.member.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.member.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.member.put>[0]
          options?: Parameters<typeof client.api.group.member.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiGroupMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGroupMemberMutationKey() {
  return ['api', '/api/group/member', 'POST'] as const
}

export function getPostApiGroupMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.member.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.member.post>[0]
      options?: Parameters<typeof client.api.group.member.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.member.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.member.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.member.post>[0]
          options?: Parameters<typeof client.api.group.member.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiGroupMemberMutationKey() {
  return ['api', '/api/group/member', 'DELETE'] as const
}

export function getDeleteApiGroupMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.member.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.member.delete>[0]
      options?: Parameters<typeof client.api.group.member.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGroupMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.member.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGroupMember<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.group.member.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.member.delete>[0]
          options?: Parameters<typeof client.api.group.member.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiGroupMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGroupMemberSearchMutationKey() {
  return ['api', '/api/group/member/search', 'POST'] as const
}

export function getPostApiGroupMemberSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.group.member.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.member.search.post>[0]
      options?: Parameters<typeof client.api.group.member.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupMemberSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.member.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroupMemberSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.member.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.group.member.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.member.search.post>[0]
          options?: Parameters<typeof client.api.group.member.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupMemberSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGroupSearchMutationKey() {
  return ['api', '/api/group/search', 'POST'] as const
}

export function getPostApiGroupSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.group.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.group.search.post>[0]
      options?: Parameters<typeof client.api.group.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroupSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.group.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.group.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.group.search.post>[0]
          options?: Parameters<typeof client.api.group.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGroupGroupIdQueryKey(params: Parameters<typeof client.api.group>[0]) {
  return ['api', '/api/group/{groupId}', params] as const
}

export function getApiGroupGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: Parameters<ReturnType<typeof client.api.group>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGroupGroupIdQueryKey>
  >({
    queryKey: getApiGroupGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .group(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGroupGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGroupGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGroupGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGroupGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGroupGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiGroupGroupIdMutationKey() {
  return ['api', '/api/group/{groupId}', 'PUT'] as const
}

export function getPutApiGroupGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.group>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.group>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.group>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.group>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiGroupGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGroupGroupIdMutationKey() {
  return ['api', '/api/group/{groupId}', 'POST'] as const
}

export function getPostApiGroupGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.group>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.group>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGroupGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.group>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.group>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGroupGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiGroupGroupIdMutationKey() {
  return ['api', '/api/group/{groupId}', 'DELETE'] as const
}

export function getDeleteApiGroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.group>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.group>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.group>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.group>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiGroupGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiGroupGroupIdMutationKey() {
  return ['api', '/api/group/{groupId}', 'PATCH'] as const
}

export function getPatchApiGroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.group>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.group>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.group(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGroupGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.group>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.group>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.group>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGroupGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHealthQueryKey() {
  return ['api', '/api/health'] as const
}

export function getApiHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHealthQueryKey>
  >({
    queryKey: getApiHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiHealth<
  TData = Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiHealth<
  TData = Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIdentityProviderQueryKey(
  options?: Parameters<(typeof client.api)['identity-provider']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider', keyArgs] as const
}

export function getApiIdentityProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-provider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderQueryKey>
  >({
    queryKey: getApiIdentityProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProviderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIdentityProviderMutationKey() {
  return ['api', '/api/identity-provider', 'POST'] as const
}

export function getPostApiIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProvider<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProviderLinkQueryKey(
  options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/link', keyArgs] as const
}

export function getApiIdentityProviderLinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderLinkQueryKey>
  >({
    queryKey: getApiIdentityProviderLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderLink<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProviderLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderLink<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['link']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProviderLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIdentityProviderLinkMutationKey() {
  return ['api', '/api/identity-provider/link', 'POST'] as const
}

export function getPostApiIdentityProviderLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['link']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['link']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['link']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiIdentityProviderLinkMutationKey() {
  return ['api', '/api/identity-provider/link', 'DELETE'] as const
}

export function getDeleteApiIdentityProviderLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIdentityProviderLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].link.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIdentityProviderLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['link']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['link']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIdentityProviderLinkMutationOptions<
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

export function getApiIdentityProviderLinkPendingPendingLinkIdQueryKey(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/link/pending/{pendingLinkId}', params, keyArgs] as const
}

export function getApiIdentityProviderLinkPendingPendingLinkIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderLinkPendingPendingLinkIdQueryKey>
  >({
    queryKey: getApiIdentityProviderLinkPendingPendingLinkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].link
        .pending(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderLinkPendingPendingLinkId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLinkPendingPendingLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIdentityProviderLinkPendingPendingLinkIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderLinkPendingPendingLinkId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']['link']['pending']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLinkPendingPendingLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api)['identity-provider']['link']['pending']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIdentityProviderLinkPendingPendingLinkIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiIdentityProviderLoginMutationKey() {
  return ['api', '/api/identity-provider/login', 'POST'] as const
}

export function getPostApiIdentityProviderLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['login']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['login']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['login']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['login']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['login']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProviderLookupQueryKey(
  options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/lookup', keyArgs] as const
}

export function getApiIdentityProviderLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderLookupQueryKey>
  >({
    queryKey: getApiIdentityProviderLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProviderLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProviderLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIdentityProviderSearchQueryKey(
  options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/search', keyArgs] as const
}

export function getApiIdentityProviderSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderSearchQueryKey>
  >({
    queryKey: getApiIdentityProviderSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProviderSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProviderSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIdentityProviderSearchMutationKey() {
  return ['api', '/api/identity-provider/search', 'POST'] as const
}

export function getPostApiIdentityProviderSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['search']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderSearchMutationOptions<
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

export function getPostApiIdentityProviderStartMutationKey() {
  return ['api', '/api/identity-provider/start', 'POST'] as const
}

export function getPostApiIdentityProviderStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['start']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['start']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProviderTestQueryKey(
  options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/identity-provider/test', keyArgs] as const
}

export function getApiIdentityProviderTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderTestQueryKey>
  >({
    queryKey: getApiIdentityProviderTestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'].test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIdentityProviderTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['identity-provider']['test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIdentityProviderTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIdentityProviderTestMutationKey() {
  return ['api', '/api/identity-provider/test', 'POST'] as const
}

export function getPostApiIdentityProviderTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['identity-provider']['test']['post']>[0]
      options?: Parameters<(typeof client.api)['identity-provider']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'].test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['identity-provider']['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['identity-provider']['test']['post']>[0]
          options?: Parameters<(typeof client.api)['identity-provider']['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIdentityProviderIdentityProviderIdQueryKey(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
) {
  return ['api', '/api/identity-provider/{identityProviderId}', params] as const
}

export function getApiIdentityProviderIdentityProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIdentityProviderIdentityProviderIdQueryKey>
  >({
    queryKey: getApiIdentityProviderIdentityProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['identity-provider'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIdentityProviderIdentityProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderIdentityProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIdentityProviderIdentityProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIdentityProviderIdentityProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIdentityProviderIdentityProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIdentityProviderIdentityProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiIdentityProviderIdentityProviderIdMutationKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'PUT'] as const
}

export function getPutApiIdentityProviderIdentityProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiIdentityProviderIdentityProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiIdentityProviderIdentityProviderIdMutationOptions<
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

export function getPostApiIdentityProviderIdentityProviderIdMutationKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'POST'] as const
}

export function getPostApiIdentityProviderIdentityProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityProviderIdentityProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityProviderIdentityProviderIdMutationOptions<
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

export function getDeleteApiIdentityProviderIdentityProviderIdMutationKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'DELETE'] as const
}

export function getDeleteApiIdentityProviderIdentityProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIdentityProviderIdentityProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIdentityProviderIdentityProviderIdMutationOptions<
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

export function getPatchApiIdentityProviderIdentityProviderIdMutationKey() {
  return ['api', '/api/identity-provider/{identityProviderId}', 'PATCH'] as const
}

export function getPatchApiIdentityProviderIdentityProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIdentityProviderIdentityProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['identity-provider'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIdentityProviderIdentityProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['identity-provider']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['identity-provider']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIdentityProviderIdentityProviderIdMutationOptions<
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

export function getPostApiIdentityVerifyMutationKey() {
  return ['api', '/api/identity/verify', 'POST'] as const
}

export function getPostApiIdentityVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.identity.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.identity.verify.post>[0]
      options?: Parameters<typeof client.api.identity.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identity.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.identity.verify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.identity.verify.post>[0]
          options?: Parameters<typeof client.api.identity.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiIdentityVerifyCompleteMutationKey() {
  return ['api', '/api/identity/verify/complete', 'POST'] as const
}

export function getPostApiIdentityVerifyCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.identity.verify.complete.post>[0]
      options?: Parameters<typeof client.api.identity.verify.complete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityVerifyCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identity.verify.complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityVerifyComplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.identity.verify.complete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.identity.verify.complete.post>[0]
          options?: Parameters<typeof client.api.identity.verify.complete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityVerifyCompleteMutationOptions<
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

export function getPostApiIdentityVerifySendMutationKey() {
  return ['api', '/api/identity/verify/send', 'POST'] as const
}

export function getPostApiIdentityVerifySendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.identity.verify.send.post>[0]
      options?: Parameters<typeof client.api.identity.verify.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityVerifySendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identity.verify.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityVerifySend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identity.verify.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.identity.verify.send.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.identity.verify.send.post>[0]
          options?: Parameters<typeof client.api.identity.verify.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityVerifySendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiIdentityVerifyStartMutationKey() {
  return ['api', '/api/identity/verify/start', 'POST'] as const
}

export function getPostApiIdentityVerifyStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.identity.verify.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.identity.verify.start.post>[0]
      options?: Parameters<typeof client.api.identity.verify.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIdentityVerifyStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.identity.verify.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIdentityVerifyStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.identity.verify.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.identity.verify.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.identity.verify.start.post>[0]
          options?: Parameters<typeof client.api.identity.verify.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIdentityVerifyStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIntegrationQueryKey() {
  return ['api', '/api/integration'] as const
}

export function getApiIntegrationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.get>>['error'], null>,
>(options?: Parameters<typeof client.api.integration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIntegrationQueryKey>
  >({
    queryKey: getApiIntegrationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.integration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIntegration<
  TData = Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIntegrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.integration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIntegrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIntegration<
  TData = Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.integration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIntegrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.integration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIntegrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiIntegrationMutationKey() {
  return ['api', '/api/integration', 'PUT'] as const
}

export function getPutApiIntegrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.integration.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.integration.put>[0]
      options?: Parameters<typeof client.api.integration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.integration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.integration.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.integration.put>[0]
          options?: Parameters<typeof client.api.integration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiIntegrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiIntegrationMutationKey() {
  return ['api', '/api/integration', 'PATCH'] as const
}

export function getPatchApiIntegrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.integration.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.integration.patch>[0]
      options?: Parameters<typeof client.api.integration.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIntegrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.integration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIntegration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.integration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.integration.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.integration.patch>[0]
          options?: Parameters<typeof client.api.integration.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIntegrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiIpAclMutationKey() {
  return ['api', '/api/ip-acl', 'POST'] as const
}

export function getPostApiIpAclMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['ip-acl']['post']>[0]
      options?: Parameters<(typeof client.api)['ip-acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIpAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIpAcl<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ip-acl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['ip-acl']['post']>[0]
          options?: Parameters<(typeof client.api)['ip-acl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIpAclMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIpAclSearchQueryKey(
  options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ip-acl/search', keyArgs] as const
}

export function getApiIpAclSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIpAclSearchQueryKey>
  >({
    queryKey: getApiIpAclSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['ip-acl'].search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIpAclSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIpAclSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIpAclSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIpAclSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIpAclSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['ip-acl']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIpAclSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIpAclSearchMutationKey() {
  return ['api', '/api/ip-acl/search', 'POST'] as const
}

export function getPostApiIpAclSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['ip-acl']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['ip-acl']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIpAclSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIpAclSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['ip-acl']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['ip-acl']['search']['post']>[0]
          options?: Parameters<(typeof client.api)['ip-acl']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIpAclSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiIpAclAccessControlListIdMutationKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'PUT'] as const
}

export function getPutApiIpAclAccessControlListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['ip-acl']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiIpAclAccessControlListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiIpAclAccessControlListIdMutationOptions<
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

export function getPostApiIpAclAccessControlListIdMutationKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'POST'] as const
}

export function getPostApiIpAclAccessControlListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['ip-acl']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIpAclAccessControlListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIpAclAccessControlListIdMutationOptions<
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

export function getPatchApiIpAclAccessControlListIdMutationKey() {
  return ['api', '/api/ip-acl/{accessControlListId}', 'PATCH'] as const
}

export function getPatchApiIpAclAccessControlListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['ip-acl']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIpAclAccessControlListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIpAclAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIpAclAccessControlListIdMutationOptions<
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

export function getApiIpAclIpAccessControlListIdQueryKey(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
) {
  return ['api', '/api/ip-acl/{ipAccessControlListId}', params] as const
}

export function getApiIpAclIpAccessControlListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIpAclIpAccessControlListIdQueryKey>
  >({
    queryKey: getApiIpAclIpAccessControlListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['ip-acl'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIpAclIpAccessControlListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIpAclIpAccessControlListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiIpAclIpAccessControlListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiIpAclIpAccessControlListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIpAclIpAccessControlListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiIpAclIpAccessControlListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiIpAclIpAccessControlListIdMutationKey() {
  return ['api', '/api/ip-acl/{ipAccessControlListId}', 'DELETE'] as const
}

export function getDeleteApiIpAclIpAccessControlListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['ip-acl']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIpAclIpAccessControlListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['ip-acl'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIpAclIpAccessControlListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['ip-acl']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ip-acl']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['ip-acl']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIpAclIpAccessControlListIdMutationOptions<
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

export function getApiJwtIssueQueryKey(options?: Parameters<typeof client.api.jwt.issue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/issue', keyArgs] as const
}

export function getApiJwtIssueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.issue.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jwt.issue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJwtIssueQueryKey>
  >({
    queryKey: getApiJwtIssueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jwt.issue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJwtIssue<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.issue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtIssueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.issue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJwtIssueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJwtIssue<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.issue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.issue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtIssueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.issue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJwtIssueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJwtPublicKeyQueryKey(
  options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/public-key', keyArgs] as const
}

export function getApiJwtPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJwtPublicKeyQueryKey>
  >({
    queryKey: getApiJwtPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jwt['public-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJwtPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJwtPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJwtPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.jwt)['public-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.jwt)['public-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJwtPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiJwtReconcileMutationKey() {
  return ['api', '/api/jwt/reconcile', 'POST'] as const
}

export function getPostApiJwtReconcileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jwt.reconcile.post>[0]
      options?: Parameters<typeof client.api.jwt.reconcile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJwtReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jwt.reconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJwtReconcile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.reconcile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jwt.reconcile.post>[0]
          options?: Parameters<typeof client.api.jwt.reconcile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJwtReconcileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJwtRefreshQueryKey(
  options?: Parameters<typeof client.api.jwt.refresh.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jwt/refresh', keyArgs] as const
}

export function getApiJwtRefreshQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jwt.refresh.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJwtRefreshQueryKey>
  >({
    queryKey: getApiJwtRefreshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jwt.refresh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJwtRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtRefreshQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.refresh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJwtRefreshQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJwtRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtRefreshQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.refresh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJwtRefreshQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiJwtRefreshMutationKey() {
  return ['api', '/api/jwt/refresh', 'POST'] as const
}

export function getPostApiJwtRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jwt.refresh.post>[0]
      options?: Parameters<typeof client.api.jwt.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJwtRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jwt.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jwt.refresh.post>[0]
          options?: Parameters<typeof client.api.jwt.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJwtRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiJwtRefreshMutationKey() {
  return ['api', '/api/jwt/refresh', 'DELETE'] as const
}

export function getDeleteApiJwtRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jwt.refresh.delete>[0]
      options?: Parameters<typeof client.api.jwt.refresh.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJwtRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jwt.refresh.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJwtRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.refresh.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jwt.refresh.delete>[0]
          options?: Parameters<typeof client.api.jwt.refresh.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJwtRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJwtRefreshTokenIdQueryKey(
  params: Parameters<typeof client.api.jwt.refresh>[0],
) {
  return ['api', '/api/jwt/refresh/{tokenId}', params] as const
}

export function getApiJwtRefreshTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJwtRefreshTokenIdQueryKey>
  >({
    queryKey: getApiJwtRefreshTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jwt
        .refresh(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJwtRefreshTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtRefreshTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJwtRefreshTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJwtRefreshTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtRefreshTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJwtRefreshTokenIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiJwtRefreshTokenIdMutationKey() {
  return ['api', '/api/jwt/refresh/{tokenId}', 'DELETE'] as const
}

export function getDeleteApiJwtRefreshTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jwt.refresh>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJwtRefreshTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jwt.refresh(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJwtRefreshTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jwt.refresh>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jwt.refresh>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.jwt.refresh>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJwtRefreshTokenIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiJwtValidateQueryKey() {
  return ['api', '/api/jwt/validate'] as const
}

export function getApiJwtValidateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jwt.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJwtValidateQueryKey>
  >({
    queryKey: getApiJwtValidateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jwt.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJwtValidate<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJwtValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJwtValidate<
  TData = Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJwtValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jwt.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJwtValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiJwtVendMutationKey() {
  return ['api', '/api/jwt/vend', 'POST'] as const
}

export function getPostApiJwtVendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.vend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jwt.vend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jwt.vend.post>[0]
      options?: Parameters<typeof client.api.jwt.vend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJwtVendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jwt.vend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJwtVend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jwt.vend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jwt.vend.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jwt.vend.post>[0]
          options?: Parameters<typeof client.api.jwt.vend.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJwtVendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeyQueryKey() {
  return ['api', '/api/key'] as const
}

export function getApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.get>>['error'], null>,
>(options?: Parameters<typeof client.api.key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyQueryKey>
  >({
    queryKey: getApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiKeyGenerateMutationKey() {
  return ['api', '/api/key/generate', 'POST'] as const
}

export function getPostApiKeyGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.key.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.key.generate.post>[0]
      options?: Parameters<typeof client.api.key.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeyGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.generate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.key.generate.post>[0]
          options?: Parameters<typeof client.api.key.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeyGenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiKeyGenerateKeyIdMutationKey() {
  return ['api', '/api/key/generate/{keyId}', 'POST'] as const
}

export function getPostApiKeyGenerateKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.key.generate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.key.generate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.key.generate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyGenerateKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key.generate(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeyGenerateKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.key.generate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key.generate>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.key.generate>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.key.generate>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeyGenerateKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiKeyImportMutationKey() {
  return ['api', '/api/key/import', 'POST'] as const
}

export function getPostApiKeyImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.key.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.key.import.post>[0]
      options?: Parameters<typeof client.api.key.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeyImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.key.import.post>[0]
          options?: Parameters<typeof client.api.key.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeyImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiKeyImportKeyIdMutationKey() {
  return ['api', '/api/key/import/{keyId}', 'POST'] as const
}

export function getPostApiKeyImportKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.key.import>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.key.import>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.key.import>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyImportKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key.import(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeyImportKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.key.import>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key.import>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.key.import>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.key.import>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeyImportKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeySearchQueryKey(options?: Parameters<typeof client.api.key.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/key/search', keyArgs] as const
}

export function getApiKeySearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.key.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeySearchQueryKey>
  >({
    queryKey: getApiKeySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.key.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeySearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.key.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeySearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.key.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiKeySearchMutationKey() {
  return ['api', '/api/key/search', 'POST'] as const
}

export function getPostApiKeySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.key.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.key.search.post>[0]
      options?: Parameters<typeof client.api.key.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.key.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.key.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.key.search.post>[0]
          options?: Parameters<typeof client.api.key.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeyKeyIdQueryKey(params: Parameters<typeof client.api.key>[0]) {
  return ['api', '/api/key/{keyId}', params] as const
}

export function getApiKeyKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: Parameters<ReturnType<typeof client.api.key>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyKeyIdQueryKey>
  >({
    queryKey: getApiKeyKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .key(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeyKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeyKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeyKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeyKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiKeyKeyIdMutationKey() {
  return ['api', '/api/key/{keyId}', 'PUT'] as const
}

export function getPutApiKeyKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.key>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.key>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.key>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.key>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeyKeyIdMutationKey() {
  return ['api', '/api/key/{keyId}', 'DELETE'] as const
}

export function getDeleteApiKeyKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.key>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.key>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.key>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeyKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.key(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeyKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.key>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.key>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.key>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeyKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaQueryKey(options?: Parameters<typeof client.api.lambda.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lambda', keyArgs] as const
}

export function getApiLambdaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lambda.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaQueryKey>
  >({
    queryKey: getApiLambdaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambda<
  TData = Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLambdaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLambda<
  TData = Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lambda.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLambdaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLambdaMutationKey() {
  return ['api', '/api/lambda', 'POST'] as const
}

export function getPostApiLambdaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.lambda.post>[0]
      options?: Parameters<typeof client.api.lambda.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambda<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lambda.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.lambda.post>[0]
          options?: Parameters<typeof client.api.lambda.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLambdaSearchMutationKey() {
  return ['api', '/api/lambda/search', 'POST'] as const
}

export function getPostApiLambdaSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.lambda.search.post>[0]
      options?: Parameters<typeof client.api.lambda.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambdaSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lambda.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.lambda.search.post>[0]
          options?: Parameters<typeof client.api.lambda.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaLambdaIdQueryKey(params: Parameters<typeof client.api.lambda>[0]) {
  return ['api', '/api/lambda/{lambdaId}', params] as const
}

export function getApiLambdaLambdaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: Parameters<ReturnType<typeof client.api.lambda>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaLambdaIdQueryKey>
  >({
    queryKey: getApiLambdaLambdaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lambda(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambdaLambdaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaLambdaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLambdaLambdaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLambdaLambdaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaLambdaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLambdaLambdaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiLambdaLambdaIdMutationKey() {
  return ['api', '/api/lambda/{lambdaId}', 'PUT'] as const
}

export function getPutApiLambdaLambdaIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.lambda>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLambdaLambdaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLambdaLambdaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.lambda>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiLambdaLambdaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLambdaLambdaIdMutationKey() {
  return ['api', '/api/lambda/{lambdaId}', 'POST'] as const
}

export function getPostApiLambdaLambdaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.lambda>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaLambdaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.lambda>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaLambdaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLambdaLambdaIdMutationKey() {
  return ['api', '/api/lambda/{lambdaId}', 'DELETE'] as const
}

export function getDeleteApiLambdaLambdaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLambdaLambdaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLambdaLambdaIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiLambdaLambdaIdMutationKey() {
  return ['api', '/api/lambda/{lambdaId}', 'PATCH'] as const
}

export function getPatchApiLambdaLambdaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.lambda>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLambdaLambdaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLambdaLambdaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.lambda>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLambdaLambdaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiLoginMutationKey() {
  return ['api', '/api/login', 'PUT'] as const
}

export function getPutApiLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.login.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.login.put>[0]
      options?: Parameters<typeof client.api.login.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.login.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.login.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.login.put>[0]
          options?: Parameters<typeof client.api.login.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLoginMutationKey() {
  return ['api', '/api/login', 'POST'] as const
}

export function getPostApiLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.login.post>[0]
      options?: Parameters<typeof client.api.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.login.post>[0]
          options?: Parameters<typeof client.api.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiLoginUserIdApplicationIdMutationKey() {
  return ['api', '/api/login/{userId}/{applicationId}', 'PUT'] as const
}

export function getPutApiLoginUserIdApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.login>[0],
  params2: Parameters<ReturnType<typeof client.api.login>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLoginUserIdApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.login(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLoginUserIdApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.login>[0],
  params2: Parameters<ReturnType<typeof client.api.login>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.login>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api.login>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiLoginUserIdApplicationIdMutationOptions<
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

export function getPostApiLogoutMutationKey() {
  return ['api', '/api/logout', 'POST'] as const
}

export function getPostApiLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.logout.post>[0]
      options?: Parameters<typeof client.api.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.logout.post>[0]
          options?: Parameters<typeof client.api.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMessageTemplateQueryKey() {
  return ['api', '/api/message/template'] as const
}

export function getApiMessageTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.message.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.get>>['error'], null>,
>(options?: Parameters<typeof client.api.message.template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.message.template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessageTemplateQueryKey>
  >({
    queryKey: getApiMessageTemplateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.message.template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMessageTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.message.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.message.template.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessageTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.message.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMessageTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMessageTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.message.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.message.template.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessageTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.message.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMessageTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiMessageTemplateMutationKey() {
  return ['api', '/api/message/template', 'POST'] as const
}

export function getPostApiMessageTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.message.template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.message.template.post>[0]
      options?: Parameters<typeof client.api.message.template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessageTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessageTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.message.template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.message.template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.message.template.post>[0]
          options?: Parameters<typeof client.api.message.template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMessageTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiMessageTemplatePreviewMutationKey() {
  return ['api', '/api/message/template/preview', 'POST'] as const
}

export function getPostApiMessageTemplatePreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.message.template.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.message.template.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.message.template.preview.post>[0]
      options?: Parameters<typeof client.api.message.template.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessageTemplatePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessageTemplatePreview<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.message.template.preview.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.message.template.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.message.template.preview.post>[0]
          options?: Parameters<typeof client.api.message.template.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMessageTemplatePreviewMutationOptions<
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

export function getApiMessageTemplateMessageTemplateIdQueryKey(
  params: Parameters<typeof client.api.message.template>[0],
) {
  return ['api', '/api/message/template/{messageTemplateId}', params] as const
}

export function getApiMessageTemplateMessageTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: Parameters<ReturnType<typeof client.api.message.template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessageTemplateMessageTemplateIdQueryKey>
  >({
    queryKey: getApiMessageTemplateMessageTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.message
        .template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMessageTemplateMessageTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessageTemplateMessageTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.message.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMessageTemplateMessageTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMessageTemplateMessageTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessageTemplateMessageTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.message.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMessageTemplateMessageTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiMessageTemplateMessageTemplateIdMutationKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'PUT'] as const
}

export function getPutApiMessageTemplateMessageTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.message.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.message.template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.message.template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMessageTemplateMessageTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.message.template>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.message.template>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiMessageTemplateMessageTemplateIdMutationOptions<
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

export function getPostApiMessageTemplateMessageTemplateIdMutationKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'POST'] as const
}

export function getPostApiMessageTemplateMessageTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.message.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.message.template>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.message.template>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessageTemplateMessageTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.message.template>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.message.template>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMessageTemplateMessageTemplateIdMutationOptions<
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

export function getDeleteApiMessageTemplateMessageTemplateIdMutationKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'DELETE'] as const
}

export function getDeleteApiMessageTemplateMessageTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.message.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMessageTemplateMessageTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.message.template>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiMessageTemplateMessageTemplateIdMutationOptions<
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

export function getPatchApiMessageTemplateMessageTemplateIdMutationKey() {
  return ['api', '/api/message/template/{messageTemplateId}', 'PATCH'] as const
}

export function getPatchApiMessageTemplateMessageTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.message.template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.message.template>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.message.template>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMessageTemplateMessageTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.message.template(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMessageTemplateMessageTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.message.template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.message.template>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.message.template>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.message.template>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMessageTemplateMessageTemplateIdMutationOptions<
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

export function getApiMessengerQueryKey() {
  return ['api', '/api/messenger'] as const
}

export function getApiMessengerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.get>>['error'], null>,
>(options?: Parameters<typeof client.api.messenger.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessengerQueryKey>
  >({
    queryKey: getApiMessengerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.messenger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMessenger<
  TData = Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessengerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.messenger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMessengerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMessenger<
  TData = Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.messenger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessengerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.messenger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMessengerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiMessengerMutationKey() {
  return ['api', '/api/messenger', 'POST'] as const
}

export function getPostApiMessengerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.messenger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.messenger.post>[0]
      options?: Parameters<typeof client.api.messenger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessengerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messenger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessenger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messenger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.messenger.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.messenger.post>[0]
          options?: Parameters<typeof client.api.messenger.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMessengerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMessengerMessengerIdQueryKey(
  params: Parameters<typeof client.api.messenger>[0],
) {
  return ['api', '/api/messenger/{messengerId}', params] as const
}

export function getApiMessengerMessengerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: Parameters<ReturnType<typeof client.api.messenger>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessengerMessengerIdQueryKey>
  >({
    queryKey: getApiMessengerMessengerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .messenger(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMessengerMessengerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessengerMessengerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.messenger>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMessengerMessengerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMessengerMessengerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessengerMessengerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.messenger>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMessengerMessengerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiMessengerMessengerIdMutationKey() {
  return ['api', '/api/messenger/{messengerId}', 'PUT'] as const
}

export function getPutApiMessengerMessengerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.messenger>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.messenger>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMessengerMessengerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messenger(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.messenger>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.messenger>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiMessengerMessengerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiMessengerMessengerIdMutationKey() {
  return ['api', '/api/messenger/{messengerId}', 'POST'] as const
}

export function getPostApiMessengerMessengerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.messenger>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.messenger>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessengerMessengerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messenger(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.messenger>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.messenger>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiMessengerMessengerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiMessengerMessengerIdMutationKey() {
  return ['api', '/api/messenger/{messengerId}', 'DELETE'] as const
}

export function getDeleteApiMessengerMessengerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMessengerMessengerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messenger(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.messenger>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiMessengerMessengerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiMessengerMessengerIdMutationKey() {
  return ['api', '/api/messenger/{messengerId}', 'PATCH'] as const
}

export function getPatchApiMessengerMessengerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.messenger>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.messenger>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.messenger>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMessengerMessengerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messenger(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMessengerMessengerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.messenger>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messenger>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.messenger>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.messenger>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMessengerMessengerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiPasswordlessLoginMutationKey() {
  return ['api', '/api/passwordless/login', 'POST'] as const
}

export function getPostApiPasswordlessLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.passwordless.login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.passwordless.login.post>[0]
      options?: Parameters<typeof client.api.passwordless.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPasswordlessLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.passwordless.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPasswordlessLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.passwordless.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.passwordless.login.post>[0]
          options?: Parameters<typeof client.api.passwordless.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPasswordlessLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPasswordlessSendMutationKey() {
  return ['api', '/api/passwordless/send', 'POST'] as const
}

export function getPostApiPasswordlessSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.passwordless.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.passwordless.send.post>[0]
      options?: Parameters<typeof client.api.passwordless.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPasswordlessSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.passwordless.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPasswordlessSend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.passwordless.send.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.passwordless.send.post>[0]
          options?: Parameters<typeof client.api.passwordless.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPasswordlessSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPasswordlessStartMutationKey() {
  return ['api', '/api/passwordless/start', 'POST'] as const
}

export function getPostApiPasswordlessStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.passwordless.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.passwordless.start.post>[0]
      options?: Parameters<typeof client.api.passwordless.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPasswordlessStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.passwordless.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPasswordlessStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.passwordless.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.passwordless.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.passwordless.start.post>[0]
          options?: Parameters<typeof client.api.passwordless.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPasswordlessStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReactorQueryKey() {
  return ['api', '/api/reactor'] as const
}

export function getApiReactorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.get>>['error'], null>,
>(options?: Parameters<typeof client.api.reactor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReactorQueryKey>
  >({
    queryKey: getApiReactorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.reactor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReactor<
  TData = Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReactorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reactor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReactorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReactor<
  TData = Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReactorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reactor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReactorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiReactorMutationKey() {
  return ['api', '/api/reactor', 'PUT'] as const
}

export function getPutApiReactorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactor.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactor.put>[0]
      options?: Parameters<typeof client.api.reactor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiReactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactor.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.reactor.put>[0]
          options?: Parameters<typeof client.api.reactor.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiReactorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiReactorMutationKey() {
  return ['api', '/api/reactor', 'POST'] as const
}

export function getPostApiReactorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.reactor.post>[0]
      options?: Parameters<typeof client.api.reactor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactor.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.reactor.post>[0]
          options?: Parameters<typeof client.api.reactor.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiReactorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiReactorMutationKey() {
  return ['api', '/api/reactor', 'DELETE'] as const
}

export function getDeleteApiReactorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactor.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reactor.delete>[0]
      options?: Parameters<typeof client.api.reactor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiReactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reactor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiReactor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.reactor.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.reactor.delete>[0]
          options?: Parameters<typeof client.api.reactor.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiReactorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReactorMetricsQueryKey() {
  return ['api', '/api/reactor/metrics'] as const
}

export function getApiReactorMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reactor.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.api.reactor.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReactorMetricsQueryKey>
  >({
    queryKey: getApiReactorMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.reactor.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReactorMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reactor.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.reactor.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReactorMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reactor.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReactorMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReactorMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reactor.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reactor.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.reactor.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReactorMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reactor.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReactorMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReportDailyActiveUserQueryKey(
  options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/daily-active-user', keyArgs] as const
}

export function getApiReportDailyActiveUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportDailyActiveUserQueryKey>
  >({
    queryKey: getApiReportDailyActiveUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.report['daily-active-user'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReportDailyActiveUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportDailyActiveUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReportDailyActiveUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReportDailyActiveUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.report)['daily-active-user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportDailyActiveUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.report)['daily-active-user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReportDailyActiveUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReportLoginQueryKey(
  options?: Parameters<typeof client.api.report.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/login', keyArgs] as const
}

export function getApiReportLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.login.get>>['error'], null>,
>(options?: Parameters<typeof client.api.report.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportLoginQueryKey>
  >({
    queryKey: getApiReportLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.report.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReportLogin<
  TData = Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReportLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReportLogin<
  TData = Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.report.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReportLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReportMonthlyActiveUserQueryKey(
  options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/monthly-active-user', keyArgs] as const
}

export function getApiReportMonthlyActiveUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportMonthlyActiveUserQueryKey>
  >({
    queryKey: getApiReportMonthlyActiveUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.report['monthly-active-user'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReportMonthlyActiveUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportMonthlyActiveUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReportMonthlyActiveUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReportMonthlyActiveUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.report)['monthly-active-user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportMonthlyActiveUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.report)['monthly-active-user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReportMonthlyActiveUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReportRegistrationQueryKey(
  options?: Parameters<typeof client.api.report.registration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/registration', keyArgs] as const
}

export function getApiReportRegistrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.registration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.registration.get>>['error'], null>,
>(options?: Parameters<typeof client.api.report.registration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.report.registration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportRegistrationQueryKey>
  >({
    queryKey: getApiReportRegistrationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.report.registration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReportRegistration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.registration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.registration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.report.registration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.registration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReportRegistrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReportRegistration<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.registration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.registration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.report.registration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportRegistrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.registration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReportRegistrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReportTotalsQueryKey(
  options?: Parameters<typeof client.api.report.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/report/totals', keyArgs] as const
}

export function getApiReportTotalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.totals.get>>['error'], null>,
>(options?: Parameters<typeof client.api.report.totals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReportTotalsQueryKey>
  >({
    queryKey: getApiReportTotalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.report.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReportTotals<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReportTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReportTotals<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.report.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.report.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.report.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReportTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.report.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReportTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiStatusQueryKey() {
  return ['api', '/api/status'] as const
}

export function getApiStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStatusQueryKey>
  >({
    queryKey: getApiStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSystemConfigurationQueryKey() {
  return ['api', '/api/system-configuration'] as const
}

export function getApiSystemConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['system-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemConfigurationQueryKey>
  >({
    queryKey: getApiSystemConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['system-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['system-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['system-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['system-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiSystemConfigurationMutationKey() {
  return ['api', '/api/system-configuration', 'PUT'] as const
}

export function getPutApiSystemConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['system-configuration']['put']>[0]
      options?: Parameters<(typeof client.api)['system-configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSystemConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['system-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['system-configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['system-configuration']['put']>[0]
          options?: Parameters<(typeof client.api)['system-configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiSystemConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiSystemConfigurationMutationKey() {
  return ['api', '/api/system-configuration', 'PATCH'] as const
}

export function getPatchApiSystemConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['system-configuration']['patch']>[0]
      options?: Parameters<(typeof client.api)['system-configuration']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSystemConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['system-configuration'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSystemConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['system-configuration']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['system-configuration']['patch']>[0]
          options?: Parameters<(typeof client.api)['system-configuration']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiSystemConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemAuditLogMutationKey() {
  return ['api', '/api/system/audit-log', 'POST'] as const
}

export function getPostApiSystemAuditLogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.system)['audit-log']['post']>[0]
      options?: Parameters<(typeof client.api.system)['audit-log']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAuditLogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system['audit-log'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAuditLog<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.system)['audit-log']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.system)['audit-log']['post']>[0]
          options?: Parameters<(typeof client.api.system)['audit-log']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemAuditLogMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemAuditLogSearchMutationKey() {
  return ['api', '/api/system/audit-log/search', 'POST'] as const
}

export function getPostApiSystemAuditLogSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAuditLogSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system['audit-log'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAuditLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.system)['audit-log']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[0]
          options?: Parameters<(typeof client.api.system)['audit-log']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemAuditLogSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSystemAuditLogAuditLogIdQueryKey(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
) {
  return ['api', '/api/system/audit-log/{auditLogId}', params] as const
}

export function getApiSystemAuditLogAuditLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api.system)['audit-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemAuditLogAuditLogIdQueryKey>
  >({
    queryKey: getApiSystemAuditLogAuditLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system['audit-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemAuditLogAuditLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemAuditLogAuditLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['audit-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSystemAuditLogAuditLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSystemAuditLogAuditLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['audit-log']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['audit-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemAuditLogAuditLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['audit-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSystemAuditLogAuditLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSystemEventLogSearchMutationKey() {
  return ['api', '/api/system/event-log/search', 'POST'] as const
}

export function getPostApiSystemEventLogSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.system)['event-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['event-log']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemEventLogSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system['event-log'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemEventLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.system)['event-log']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.system)['event-log']['search']['post']>[0]
          options?: Parameters<(typeof client.api.system)['event-log']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemEventLogSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSystemEventLogEventLogIdQueryKey(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
) {
  return ['api', '/api/system/event-log/{eventLogId}', params] as const
}

export function getApiSystemEventLogEventLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api.system)['event-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemEventLogEventLogIdQueryKey>
  >({
    queryKey: getApiSystemEventLogEventLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system['event-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemEventLogEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemEventLogEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['event-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSystemEventLogEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSystemEventLogEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['event-log']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['event-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemEventLogEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['event-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSystemEventLogEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSystemLoginRecordSearchMutationKey() {
  return ['api', '/api/system/login-record/search', 'POST'] as const
}

export function getPostApiSystemLoginRecordSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.system)['login-record']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['login-record']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemLoginRecordSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system['login-record'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemLoginRecordSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.system)['login-record']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.system)['login-record']['search']['post']>[0]
          options?: Parameters<(typeof client.api.system)['login-record']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemLoginRecordSearchMutationOptions<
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

export function getApiSystemReindexQueryKey() {
  return ['api', '/api/system/reindex'] as const
}

export function getApiSystemReindexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.reindex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system.reindex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemReindexQueryKey>
  >({
    queryKey: getApiSystemReindexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.reindex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemReindex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.reindex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemReindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.reindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemReindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemReindex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.reindex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.reindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemReindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.reindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemReindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSystemReindexMutationKey() {
  return ['api', '/api/system/reindex', 'POST'] as const
}

export function getPostApiSystemReindexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.reindex.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.system.reindex.post>[0]
      options?: Parameters<typeof client.api.system.reindex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.reindex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.reindex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.system.reindex.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.system.reindex.post>[0]
          options?: Parameters<typeof client.api.system.reindex.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemReindexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSystemVersionQueryKey() {
  return ['api', '/api/system/version'] as const
}

export function getApiSystemVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemVersionQueryKey>
  >({
    queryKey: getApiSystemVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSystemVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSystemVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.system.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSystemVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryKey(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
) {
  return ['api', '/api/system/webhook-attempt-log/{webhookAttemptLogId}', params] as const
}

export function getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryKey>
  >({
    queryKey: getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system['webhook-attempt-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemWebhookAttemptLogWebhookAttemptLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSystemWebhookAttemptLogWebhookAttemptLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-attempt-log']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-attempt-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSystemWebhookAttemptLogWebhookAttemptLogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSystemWebhookEventLogSearchMutationKey() {
  return ['api', '/api/system/webhook-event-log/search', 'POST'] as const
}

export function getPostApiSystemWebhookEventLogSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[0]
      options?: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemWebhookEventLogSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system['webhook-event-log'].search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemWebhookEventLogSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.system)['webhook-event-log']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[0]
          options?: Parameters<(typeof client.api.system)['webhook-event-log']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSystemWebhookEventLogSearchMutationOptions<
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

export function getApiSystemWebhookEventLogWebhookEventLogIdQueryKey(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
) {
  return ['api', '/api/system/webhook-event-log/{webhookEventLogId}', params] as const
}

export function getApiSystemWebhookEventLogWebhookEventLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemWebhookEventLogWebhookEventLogIdQueryKey>
  >({
    queryKey: getApiSystemWebhookEventLogWebhookEventLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system['webhook-event-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSystemWebhookEventLogWebhookEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemWebhookEventLogWebhookEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSystemWebhookEventLogWebhookEventLogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSystemWebhookEventLogWebhookEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.system)['webhook-event-log']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSystemWebhookEventLogWebhookEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.system)['webhook-event-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSystemWebhookEventLogWebhookEventLogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTenantQueryKey() {
  return ['api', '/api/tenant'] as const
}

export function getApiTenantQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tenant.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTenantQueryKey>
  >({
    queryKey: getApiTenantQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tenant.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTenant<
  TData = Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tenant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTenantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTenant<
  TData = Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tenant.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tenant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTenantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTenantMutationKey() {
  return ['api', '/api/tenant', 'POST'] as const
}

export function getPostApiTenantMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tenant.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tenant.post>[0]
      options?: Parameters<typeof client.api.tenant.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTenant<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tenant.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tenant.post>[0]
          options?: Parameters<typeof client.api.tenant.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTenantMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTenantManagerQueryKey() {
  return ['api', '/api/tenant-manager'] as const
}

export function getApiTenantManagerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['tenant-manager']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTenantManagerQueryKey>
  >({
    queryKey: getApiTenantManagerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['tenant-manager'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTenantManager<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantManagerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['tenant-manager']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTenantManagerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTenantManager<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['tenant-manager']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantManagerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['tenant-manager']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTenantManagerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiTenantManagerMutationKey() {
  return ['api', '/api/tenant-manager', 'PUT'] as const
}

export function getPutApiTenantManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['tenant-manager']['put']>[0]
      options?: Parameters<(typeof client.api)['tenant-manager']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTenantManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['tenant-manager']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['tenant-manager']['put']>[0]
          options?: Parameters<(typeof client.api)['tenant-manager']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiTenantManagerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTenantManagerMutationKey() {
  return ['api', '/api/tenant-manager', 'PATCH'] as const
}

export function getPatchApiTenantManagerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['tenant-manager']['patch']>[0]
      options?: Parameters<(typeof client.api)['tenant-manager']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTenantManagerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTenantManager<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['tenant-manager']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['tenant-manager']['patch']>[0]
          options?: Parameters<(typeof client.api)['tenant-manager']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTenantManagerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiTenantManagerIdentityProviderTypeMutationKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'PUT'] as const
}

export function getPutApiTenantManagerIdentityProviderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTenantManagerIdentityProviderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager']
        ['identity-provider'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['put']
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
  const mutationDefaults = getPutApiTenantManagerIdentityProviderTypeMutationOptions<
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

export function getPostApiTenantManagerIdentityProviderTypeMutationKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'POST'] as const
}

export function getPostApiTenantManagerIdentityProviderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTenantManagerIdentityProviderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager']
        ['identity-provider'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['post']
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
  const mutationDefaults = getPostApiTenantManagerIdentityProviderTypeMutationOptions<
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

export function getDeleteApiTenantManagerIdentityProviderTypeMutationKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'DELETE'] as const
}

export function getDeleteApiTenantManagerIdentityProviderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTenantManagerIdentityProviderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager']
        ['identity-provider'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['delete']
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
  const mutationDefaults = getDeleteApiTenantManagerIdentityProviderTypeMutationOptions<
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

export function getPatchApiTenantManagerIdentityProviderTypeMutationKey() {
  return ['api', '/api/tenant-manager/identity-provider/{type}', 'PATCH'] as const
}

export function getPatchApiTenantManagerIdentityProviderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTenantManagerIdentityProviderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['tenant-manager']
        ['identity-provider'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTenantManagerIdentityProviderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['tenant-manager']['identity-provider']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api)['tenant-manager']['identity-provider']>['patch']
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
  const mutationDefaults = getPatchApiTenantManagerIdentityProviderTypeMutationOptions<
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

export function getApiTenantPasswordValidationRulesQueryKey() {
  return ['api', '/api/tenant/password-validation-rules'] as const
}

export function getApiTenantPasswordValidationRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.tenant)['password-validation-rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTenantPasswordValidationRulesQueryKey>
  >({
    queryKey: getApiTenantPasswordValidationRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tenant['password-validation-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTenantPasswordValidationRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantPasswordValidationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.tenant)['password-validation-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTenantPasswordValidationRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTenantPasswordValidationRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.tenant)['password-validation-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantPasswordValidationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.tenant)['password-validation-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTenantPasswordValidationRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTenantPasswordValidationRulesTenantIdQueryKey(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
) {
  return ['api', '/api/tenant/password-validation-rules/{tenantId}', params] as const
}

export function getApiTenantPasswordValidationRulesTenantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTenantPasswordValidationRulesTenantIdQueryKey>
  >({
    queryKey: getApiTenantPasswordValidationRulesTenantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tenant['password-validation-rules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTenantPasswordValidationRulesTenantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantPasswordValidationRulesTenantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTenantPasswordValidationRulesTenantIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTenantPasswordValidationRulesTenantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.tenant)['password-validation-rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantPasswordValidationRulesTenantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.tenant)['password-validation-rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTenantPasswordValidationRulesTenantIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiTenantSearchMutationKey() {
  return ['api', '/api/tenant/search', 'POST'] as const
}

export function getPostApiTenantSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tenant.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tenant.search.post>[0]
      options?: Parameters<typeof client.api.tenant.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTenantSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTenantSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tenant.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tenant.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tenant.search.post>[0]
          options?: Parameters<typeof client.api.tenant.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTenantSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTenantTenantIdQueryKey(params: Parameters<typeof client.api.tenant>[0]) {
  return ['api', '/api/tenant/{tenantId}', params] as const
}

export function getApiTenantTenantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: Parameters<ReturnType<typeof client.api.tenant>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTenantTenantIdQueryKey>
  >({
    queryKey: getApiTenantTenantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tenant(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTenantTenantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantTenantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTenantTenantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTenantTenantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTenantTenantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTenantTenantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiTenantTenantIdMutationKey() {
  return ['api', '/api/tenant/{tenantId}', 'PUT'] as const
}

export function getPutApiTenantTenantIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tenant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tenant>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.tenant>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTenantTenantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tenant>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.tenant>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiTenantTenantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTenantTenantIdMutationKey() {
  return ['api', '/api/tenant/{tenantId}', 'POST'] as const
}

export function getPostApiTenantTenantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tenant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tenant>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tenant>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tenant>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tenant>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTenantTenantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTenantTenantIdMutationKey() {
  return ['api', '/api/tenant/{tenantId}', 'DELETE'] as const
}

export function getDeleteApiTenantTenantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tenant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tenant>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tenant>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tenant>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.tenant>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTenantTenantIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiTenantTenantIdMutationKey() {
  return ['api', '/api/tenant/{tenantId}', 'PATCH'] as const
}

export function getPatchApiTenantTenantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tenant>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tenant>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tenant>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tenant(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tenant>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tenant>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tenant>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.tenant>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTenantTenantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiThemeQueryKey() {
  return ['api', '/api/theme'] as const
}

export function getApiThemeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.get>>['error'], null>,
>(options?: Parameters<typeof client.api.theme.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiThemeQueryKey>
  >({
    queryKey: getApiThemeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.theme.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTheme<
  TData = Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiThemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.theme.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiThemeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTheme<
  TData = Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.theme.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiThemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.theme.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiThemeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiThemeMutationKey() {
  return ['api', '/api/theme', 'POST'] as const
}

export function getPostApiThemeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.theme.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.theme.post>[0]
      options?: Parameters<typeof client.api.theme.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiThemeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTheme<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.theme.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.theme.post>[0]
          options?: Parameters<typeof client.api.theme.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiThemeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiThemeSearchMutationKey() {
  return ['api', '/api/theme/search', 'POST'] as const
}

export function getPostApiThemeSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.theme.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.theme.search.post>[0]
      options?: Parameters<typeof client.api.theme.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiThemeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiThemeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.theme.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.theme.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.theme.search.post>[0]
          options?: Parameters<typeof client.api.theme.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiThemeSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiThemeThemeIdQueryKey(params: Parameters<typeof client.api.theme>[0]) {
  return ['api', '/api/theme/{themeId}', params] as const
}

export function getApiThemeThemeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: Parameters<ReturnType<typeof client.api.theme>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiThemeThemeIdQueryKey>
  >({
    queryKey: getApiThemeThemeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .theme(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiThemeThemeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiThemeThemeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.theme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiThemeThemeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiThemeThemeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiThemeThemeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.theme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiThemeThemeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiThemeThemeIdMutationKey() {
  return ['api', '/api/theme/{themeId}', 'PUT'] as const
}

export function getPutApiThemeThemeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.theme>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.theme>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiThemeThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.theme>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.theme>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiThemeThemeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiThemeThemeIdMutationKey() {
  return ['api', '/api/theme/{themeId}', 'POST'] as const
}

export function getPostApiThemeThemeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.theme>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.theme>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiThemeThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiThemeThemeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.theme>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.theme>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiThemeThemeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiThemeThemeIdMutationKey() {
  return ['api', '/api/theme/{themeId}', 'DELETE'] as const
}

export function getDeleteApiThemeThemeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.theme>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.theme>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiThemeThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiThemeThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.theme>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.theme>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiThemeThemeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiThemeThemeIdMutationKey() {
  return ['api', '/api/theme/{themeId}', 'PATCH'] as const
}

export function getPatchApiThemeThemeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.theme>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.theme>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiThemeThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.theme(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiThemeThemeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.theme>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.theme>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.theme>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.theme>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiThemeThemeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTwoFactorLoginMutationKey() {
  return ['api', '/api/two-factor/login', 'POST'] as const
}

export function getPostApiTwoFactorLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['two-factor']['login']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['login']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTwoFactorLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['two-factor'].login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTwoFactorLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['login']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['two-factor']['login']['post']>[0]
          options?: Parameters<(typeof client.api)['two-factor']['login']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTwoFactorLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTwoFactorSecretQueryKey() {
  return ['api', '/api/two-factor/secret'] as const
}

export function getApiTwoFactorSecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['two-factor']['secret']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTwoFactorSecretQueryKey>
  >({
    queryKey: getApiTwoFactorSecretQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['two-factor'].secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTwoFactorSecret<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTwoFactorSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['two-factor']['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTwoFactorSecretQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTwoFactorSecret<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTwoFactorSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['two-factor']['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTwoFactorSecretQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTwoFactorSendMutationKey() {
  return ['api', '/api/two-factor/send', 'POST'] as const
}

export function getPostApiTwoFactorSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['two-factor']['send']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTwoFactorSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['two-factor'].send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTwoFactorSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['send']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['two-factor']['send']['post']>[0]
          options?: Parameters<(typeof client.api)['two-factor']['send']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTwoFactorSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTwoFactorSendTwoFactorIdMutationKey() {
  return ['api', '/api/two-factor/send/{twoFactorId}', 'POST'] as const
}

export function getPostApiTwoFactorSendTwoFactorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['two-factor']['send']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTwoFactorSendTwoFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['two-factor'].send(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTwoFactorSendTwoFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['two-factor']['send']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['send']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['two-factor']['send']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTwoFactorSendTwoFactorIdMutationOptions<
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

export function getPostApiTwoFactorStartMutationKey() {
  return ['api', '/api/two-factor/start', 'POST'] as const
}

export function getPostApiTwoFactorStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['two-factor']['start']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTwoFactorStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['two-factor'].start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTwoFactorStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['two-factor']['start']['post']>[0]
          options?: Parameters<(typeof client.api)['two-factor']['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTwoFactorStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTwoFactorStatusMutationKey() {
  return ['api', '/api/two-factor/status', 'POST'] as const
}

export function getPostApiTwoFactorStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['two-factor']['status']['post']>[0]
      options?: Parameters<(typeof client.api)['two-factor']['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTwoFactorStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['two-factor'].status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTwoFactorStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['two-factor']['status']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['two-factor']['status']['post']>[0]
          options?: Parameters<(typeof client.api)['two-factor']['status']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTwoFactorStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTwoFactorStatusTwoFactorTrustIdQueryKey(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/two-factor/status/{twoFactorTrustId}', params, keyArgs] as const
}

export function getApiTwoFactorStatusTwoFactorTrustIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTwoFactorStatusTwoFactorTrustIdQueryKey>
  >({
    queryKey: getApiTwoFactorStatusTwoFactorTrustIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['two-factor']
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTwoFactorStatusTwoFactorTrustId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTwoFactorStatusTwoFactorTrustIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTwoFactorStatusTwoFactorTrustIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTwoFactorStatusTwoFactorTrustId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['two-factor']['status']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['two-factor']['status']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTwoFactorStatusTwoFactorTrustIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['two-factor']['status']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTwoFactorStatusTwoFactorTrustIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserQueryKey(options?: Parameters<typeof client.api.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user', keyArgs] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserMutationKey() {
  return ['api', '/api/user', 'POST'] as const
}

export function getPostApiUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.post>[0]
      options?: Parameters<typeof client.api.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.post>[0]
          options?: Parameters<typeof client.api.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserActionQueryKey(
  options?: Parameters<(typeof client.api)['user-action']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-action', keyArgs] as const
}

export function getApiUserActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['user-action']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionQueryKey>
  >({
    queryKey: getApiUserActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-action'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-action']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-action']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserActionMutationKey() {
  return ['api', '/api/user-action', 'POST'] as const
}

export function getPostApiUserActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['user-action']['post']>[0]
      options?: Parameters<(typeof client.api)['user-action']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserAction<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-action']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['user-action']['post']>[0]
          options?: Parameters<(typeof client.api)['user-action']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserActionReasonQueryKey() {
  return ['api', '/api/user-action-reason'] as const
}

export function getApiUserActionReasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['user-action-reason']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionReasonQueryKey>
  >({
    queryKey: getApiUserActionReasonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-action-reason'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserActionReason<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionReasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-action-reason']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserActionReasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserActionReason<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action-reason']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionReasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-action-reason']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserActionReasonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserActionReasonMutationKey() {
  return ['api', '/api/user-action-reason', 'POST'] as const
}

export function getPostApiUserActionReasonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['user-action-reason']['post']>[0]
      options?: Parameters<(typeof client.api)['user-action-reason']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserActionReasonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action-reason'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserActionReason<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['user-action-reason']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['user-action-reason']['post']>[0]
          options?: Parameters<(typeof client.api)['user-action-reason']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserActionReasonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserActionReasonUserActionReasonIdQueryKey(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
) {
  return ['api', '/api/user-action-reason/{userActionReasonId}', params] as const
}

export function getApiUserActionReasonUserActionReasonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionReasonUserActionReasonIdQueryKey>
  >({
    queryKey: getApiUserActionReasonUserActionReasonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-action-reason'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserActionReasonUserActionReasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionReasonUserActionReasonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserActionReasonUserActionReasonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserActionReasonUserActionReasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionReasonUserActionReasonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserActionReasonUserActionReasonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiUserActionReasonUserActionReasonIdMutationKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'PUT'] as const
}

export function getPutApiUserActionReasonUserActionReasonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action-reason']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserActionReasonUserActionReasonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action-reason'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserActionReasonUserActionReasonIdMutationOptions<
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

export function getPostApiUserActionReasonUserActionReasonIdMutationKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'POST'] as const
}

export function getPostApiUserActionReasonUserActionReasonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action-reason']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserActionReasonUserActionReasonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action-reason'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserActionReasonUserActionReasonIdMutationOptions<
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

export function getDeleteApiUserActionReasonUserActionReasonIdMutationKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'DELETE'] as const
}

export function getDeleteApiUserActionReasonUserActionReasonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action-reason']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserActionReasonUserActionReasonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action-reason'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserActionReasonUserActionReasonIdMutationOptions<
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

export function getPatchApiUserActionReasonUserActionReasonIdMutationKey() {
  return ['api', '/api/user-action-reason/{userActionReasonId}', 'PATCH'] as const
}

export function getPatchApiUserActionReasonUserActionReasonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action-reason']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUserActionReasonUserActionReasonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action-reason'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUserActionReasonUserActionReasonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action-reason']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action-reason']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action-reason']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUserActionReasonUserActionReasonIdMutationOptions<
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

export function getApiUserActionUserActionIdQueryKey(
  params: Parameters<(typeof client.api)['user-action']>[0],
) {
  return ['api', '/api/user-action/{userActionId}', params] as const
}

export function getApiUserActionUserActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['user-action']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionUserActionIdQueryKey>
  >({
    queryKey: getApiUserActionUserActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-action'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserActionUserActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionUserActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-action']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserActionUserActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserActionUserActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionUserActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-action']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserActionUserActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiUserActionUserActionIdMutationKey() {
  return ['api', '/api/user-action/{userActionId}', 'PUT'] as const
}

export function getPutApiUserActionUserActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserActionUserActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserActionUserActionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUserActionUserActionIdMutationKey() {
  return ['api', '/api/user-action/{userActionId}', 'POST'] as const
}

export function getPostApiUserActionUserActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserActionUserActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserActionUserActionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserActionUserActionIdMutationKey() {
  return ['api', '/api/user-action/{userActionId}', 'DELETE'] as const
}

export function getDeleteApiUserActionUserActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserActionUserActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserActionUserActionIdMutationOptions<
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

export function getPatchApiUserActionUserActionIdMutationKey() {
  return ['api', '/api/user-action/{userActionId}', 'PATCH'] as const
}

export function getPatchApiUserActionUserActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['user-action']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUserActionUserActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-action'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUserActionUserActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['user-action']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['user-action']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.api)['user-action']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUserActionUserActionIdMutationOptions<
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

export function getApiUserActionQueryKey(
  options?: Parameters<typeof client.api.user.action.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/action', keyArgs] as const
}

export function getApiUserActionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.action.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionQueryKey>
  >({
    queryKey: getApiUserActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.action.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserAction<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.action.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserAction<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.action.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.action.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserActionMutationKey() {
  return ['api', '/api/user/action', 'POST'] as const
}

export function getPostApiUserActionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.action.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.action.post>[0]
      options?: Parameters<typeof client.api.user.action.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.action.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserAction<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.action.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.action.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.action.post>[0]
          options?: Parameters<typeof client.api.user.action.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserActionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserActionActionIdQueryKey(
  params: Parameters<typeof client.api.user.action>[0],
) {
  return ['api', '/api/user/action/{actionId}', params] as const
}

export function getApiUserActionActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: Parameters<ReturnType<typeof client.api.user.action>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserActionActionIdQueryKey>
  >({
    queryKey: getApiUserActionActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .action(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserActionActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.action>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserActionActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserActionActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.action>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserActionActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.action>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserActionActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiUserActionActionIdMutationKey() {
  return ['api', '/api/user/action/{actionId}', 'PUT'] as const
}

export function getPutApiUserActionActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.action>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.action>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserActionActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.action(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.action>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.action>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.action>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserActionActionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserActionActionIdMutationKey() {
  return ['api', '/api/user/action/{actionId}', 'DELETE'] as const
}

export function getDeleteApiUserActionActionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.action>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.action>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserActionActionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.action(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserActionActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.action>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.action>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.action>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserActionActionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserBulkMutationKey() {
  return ['api', '/api/user/bulk', 'DELETE'] as const
}

export function getDeleteApiUserBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.bulk.delete>[0]
      options?: Parameters<typeof client.api.user.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.bulk.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.bulk.delete>[0]
          options?: Parameters<typeof client.api.user.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserChangePasswordQueryKey(
  options?: Parameters<(typeof client.api.user)['change-password']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/change-password', keyArgs] as const
}

export function getApiUserChangePasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.user)['change-password']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserChangePasswordQueryKey>
  >({
    queryKey: getApiUserChangePasswordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user['change-password'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.user)['change-password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserChangePassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['change-password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserChangePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.user)['change-password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserChangePasswordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserChangePasswordMutationKey() {
  return ['api', '/api/user/change-password', 'POST'] as const
}

export function getPostApiUserChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.user)['change-password']['post']>[0]
      options?: Parameters<(typeof client.api.user)['change-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['change-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['change-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.user)['change-password']['post']>[0]
          options?: Parameters<(typeof client.api.user)['change-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserChangePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserChangePasswordChangePasswordIdQueryKey(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/change-password/{changePasswordId}', params, keyArgs] as const
}

export function getApiUserChangePasswordChangePasswordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserChangePasswordChangePasswordIdQueryKey>
  >({
    queryKey: getApiUserChangePasswordChangePasswordIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user['change-password'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserChangePasswordChangePasswordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserChangePasswordChangePasswordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserChangePasswordChangePasswordIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserChangePasswordChangePasswordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserChangePasswordChangePasswordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserChangePasswordChangePasswordIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUserChangePasswordChangePasswordIdMutationKey() {
  return ['api', '/api/user/change-password/{changePasswordId}', 'POST'] as const
}

export function getPostApiUserChangePasswordChangePasswordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.user)['change-password']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserChangePasswordChangePasswordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['change-password'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserChangePasswordChangePasswordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.user)['change-password']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['change-password']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api.user)['change-password']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserChangePasswordChangePasswordIdMutationOptions<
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

export function getPostApiUserCommentMutationKey() {
  return ['api', '/api/user/comment', 'POST'] as const
}

export function getPostApiUserCommentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.comment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.comment.post>[0]
      options?: Parameters<typeof client.api.user.comment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.comment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserComment<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.comment.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.comment.post>[0]
          options?: Parameters<typeof client.api.user.comment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserCommentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserCommentSearchMutationKey() {
  return ['api', '/api/user/comment/search', 'POST'] as const
}

export function getPostApiUserCommentSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.comment.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.comment.search.post>[0]
      options?: Parameters<typeof client.api.user.comment.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserCommentSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.comment.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserCommentSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.comment.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.comment.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.comment.search.post>[0]
          options?: Parameters<typeof client.api.user.comment.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserCommentSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserCommentUserIdQueryKey(
  params: Parameters<typeof client.api.user.comment>[0],
) {
  return ['api', '/api/user/comment/{userId}', params] as const
}

export function getApiUserCommentUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.comment>[0],
  options?: Parameters<ReturnType<typeof client.api.user.comment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserCommentUserIdQueryKey>
  >({
    queryKey: getApiUserCommentUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .comment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserCommentUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.comment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserCommentUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.comment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserCommentUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserCommentUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.comment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.comment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserCommentUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.comment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserCommentUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUserConsentQueryKey(
  options?: Parameters<typeof client.api.user.consent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/consent', keyArgs] as const
}

export function getApiUserConsentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.consent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserConsentQueryKey>
  >({
    queryKey: getApiUserConsentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.consent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserConsent<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.consent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserConsentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserConsent<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.consent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.consent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserConsentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserConsentMutationKey() {
  return ['api', '/api/user/consent', 'POST'] as const
}

export function getPostApiUserConsentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.consent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.consent.post>[0]
      options?: Parameters<typeof client.api.user.consent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.consent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserConsent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.consent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.consent.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.consent.post>[0]
          options?: Parameters<typeof client.api.user.consent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserConsentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserConsentUserConsentIdQueryKey(
  params: Parameters<typeof client.api.user.consent>[0],
) {
  return ['api', '/api/user/consent/{userConsentId}', params] as const
}

export function getApiUserConsentUserConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: Parameters<ReturnType<typeof client.api.user.consent>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserConsentUserConsentIdQueryKey>
  >({
    queryKey: getApiUserConsentUserConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .consent(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserConsentUserConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserConsentUserConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.consent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserConsentUserConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserConsentUserConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserConsentUserConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.consent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserConsentUserConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiUserConsentUserConsentIdMutationKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'PUT'] as const
}

export function getPutApiUserConsentUserConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.consent>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.consent>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserConsentUserConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.consent(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.consent>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.consent>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserConsentUserConsentIdMutationOptions<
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

export function getPostApiUserConsentUserConsentIdMutationKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'POST'] as const
}

export function getPostApiUserConsentUserConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.consent>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.consent>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserConsentUserConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.consent(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.consent>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.consent>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserConsentUserConsentIdMutationOptions<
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

export function getDeleteApiUserConsentUserConsentIdMutationKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'DELETE'] as const
}

export function getDeleteApiUserConsentUserConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserConsentUserConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.consent(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.consent>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserConsentUserConsentIdMutationOptions<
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

export function getPatchApiUserConsentUserConsentIdMutationKey() {
  return ['api', '/api/user/consent/{userConsentId}', 'PATCH'] as const
}

export function getPatchApiUserConsentUserConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.consent>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUserConsentUserConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.consent(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUserConsentUserConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.consent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.consent>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.consent>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUserConsentUserConsentIdMutationOptions<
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

export function getApiUserFamilyQueryKey(
  options?: Parameters<typeof client.api.user.family.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/family', keyArgs] as const
}

export function getApiUserFamilyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.family.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserFamilyQueryKey>
  >({
    queryKey: getApiUserFamilyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserFamily<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserFamily<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserFamilyMutationKey() {
  return ['api', '/api/user/family', 'POST'] as const
}

export function getPostApiUserFamilyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.family.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.family.post>[0]
      options?: Parameters<typeof client.api.user.family.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserFamilyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.family.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserFamily<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.family.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.family.post>[0]
          options?: Parameters<typeof client.api.user.family.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserFamilyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserFamilyPendingQueryKey(
  options?: Parameters<typeof client.api.user.family.pending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/family/pending', keyArgs] as const
}

export function getApiUserFamilyPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.family.pending.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserFamilyPendingQueryKey>
  >({
    queryKey: getApiUserFamilyPendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.family.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserFamilyPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.family.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserFamilyPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserFamilyPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.family.pending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.family.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserFamilyPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserFamilyRequestMutationKey() {
  return ['api', '/api/user/family/request', 'POST'] as const
}

export function getPostApiUserFamilyRequestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.family.request.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.family.request.post>[0]
      options?: Parameters<typeof client.api.user.family.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserFamilyRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.family.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserFamilyRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.family.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.family.request.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.family.request.post>[0]
          options?: Parameters<typeof client.api.user.family.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserFamilyRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserFamilyFamilyIdQueryKey(
  params: Parameters<typeof client.api.user.family>[0],
) {
  return ['api', '/api/user/family/{familyId}', params] as const
}

export function getApiUserFamilyFamilyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: Parameters<ReturnType<typeof client.api.user.family>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserFamilyFamilyIdQueryKey>
  >({
    queryKey: getApiUserFamilyFamilyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .family(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserFamilyFamilyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyFamilyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.family>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserFamilyFamilyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserFamilyFamilyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.family>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserFamilyFamilyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.family>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserFamilyFamilyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiUserFamilyFamilyIdMutationKey() {
  return ['api', '/api/user/family/{familyId}', 'PUT'] as const
}

export function getPutApiUserFamilyFamilyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.family>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.family>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.family>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserFamilyFamilyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.family(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.family>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.family>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.family>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserFamilyFamilyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUserFamilyFamilyIdMutationKey() {
  return ['api', '/api/user/family/{familyId}', 'POST'] as const
}

export function getPostApiUserFamilyFamilyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.family>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.family>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.family>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserFamilyFamilyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.family(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserFamilyFamilyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.family>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.family>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.family>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.family>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserFamilyFamilyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserFamilyFamilyIdUserIdMutationKey() {
  return ['api', '/api/user/family/{familyId}/{userId}', 'DELETE'] as const
}

export function getDeleteApiUserFamilyFamilyIdUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.family>[0],
  params2: Parameters<ReturnType<typeof client.api.user.family>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserFamilyFamilyIdUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.family(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserFamilyFamilyIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.family>[0],
  params2: Parameters<ReturnType<typeof client.api.user.family>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.api.user.family>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserFamilyFamilyIdUserIdMutationOptions<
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

export function getPostApiUserForgotPasswordMutationKey() {
  return ['api', '/api/user/forgot-password', 'POST'] as const
}

export function getPostApiUserForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.user)['forgot-password']['post']>[0]
      options?: Parameters<(typeof client.api.user)['forgot-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['forgot-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserForgotPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['forgot-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.user)['forgot-password']['post']>[0]
          options?: Parameters<(typeof client.api.user)['forgot-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserForgotPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserImportMutationKey() {
  return ['api', '/api/user/import', 'POST'] as const
}

export function getPostApiUserImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.import.post>[0]
      options?: Parameters<typeof client.api.user.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.import.post>[0]
          options?: Parameters<typeof client.api.user.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserRecentLoginQueryKey(
  options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/recent-login', keyArgs] as const
}

export function getApiUserRecentLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserRecentLoginQueryKey>
  >({
    queryKey: getApiUserRecentLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user['recent-login'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserRecentLogin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserRecentLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserRecentLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserRecentLogin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['recent-login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserRecentLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.user)['recent-login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserRecentLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUserRefreshTokenImportMutationKey() {
  return ['api', '/api/user/refresh-token/import', 'POST'] as const
}

export function getPostApiUserRefreshTokenImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[0]
      options?: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserRefreshTokenImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['refresh-token'].import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserRefreshTokenImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['refresh-token']['import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[0]
          options?: Parameters<(typeof client.api.user)['refresh-token']['import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserRefreshTokenImportMutationOptions<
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

export function getPostApiUserRegistrationMutationKey() {
  return ['api', '/api/user/registration', 'POST'] as const
}

export function getPostApiUserRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.registration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.registration.post>[0]
      options?: Parameters<typeof client.api.user.registration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.user.registration.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.registration.post>[0]
          options?: Parameters<typeof client.api.user.registration.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiUserRegistrationUserIdMutationKey() {
  return ['api', '/api/user/registration/{userId}', 'PUT'] as const
}

export function getPutApiUserRegistrationUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.registration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.registration>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.registration>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserRegistrationUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.registration(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.registration>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.registration>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserRegistrationUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUserRegistrationUserIdMutationKey() {
  return ['api', '/api/user/registration/{userId}', 'POST'] as const
}

export function getPostApiUserRegistrationUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.registration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.registration>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.registration>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserRegistrationUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.registration(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.registration>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.registration>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserRegistrationUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiUserRegistrationUserIdMutationKey() {
  return ['api', '/api/user/registration/{userId}', 'PATCH'] as const
}

export function getPatchApiUserRegistrationUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user.registration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUserRegistrationUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.registration(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUserRegistrationUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user.registration>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.user.registration>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUserRegistrationUserIdMutationOptions<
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

export function getApiUserRegistrationUserIdApplicationIdQueryKey(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
) {
  return ['api', '/api/user/registration/{userId}/{applicationId}', params, params2] as const
}

export function getApiUserRegistrationUserIdApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserRegistrationUserIdApplicationIdQueryKey>
  >({
    queryKey: getApiUserRegistrationUserIdApplicationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user
        .registration(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserRegistrationUserIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserRegistrationUserIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserRegistrationUserIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserRegistrationUserIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserRegistrationUserIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserRegistrationUserIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiUserRegistrationUserIdApplicationIdMutationKey() {
  return ['api', '/api/user/registration/{userId}/{applicationId}', 'DELETE'] as const
}

export function getDeleteApiUserRegistrationUserIdApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserRegistrationUserIdApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user
        .registration(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserRegistrationUserIdApplicationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user.registration>[0],
  params2: Parameters<ReturnType<typeof client.api.user.registration>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.user.registration>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.user.registration>>['delete']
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
  const mutationDefaults = getDeleteApiUserRegistrationUserIdApplicationIdMutationOptions<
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

export function getApiUserSearchQueryKey(
  options?: Parameters<typeof client.api.user.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/search', keyArgs] as const
}

export function getApiUserSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserSearchQueryKey>
  >({
    queryKey: getApiUserSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserSearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserSearch<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiUserSearchMutationKey() {
  return ['api', '/api/user/search', 'PUT'] as const
}

export function getPutApiUserSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.search.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.search.put>[0]
      options?: Parameters<typeof client.api.user.search.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.search.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.search.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.user.search.put>[0]
          options?: Parameters<typeof client.api.user.search.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserSearchMutationKey() {
  return ['api', '/api/user/search', 'POST'] as const
}

export function getPostApiUserSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.search.post>[0]
      options?: Parameters<typeof client.api.user.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.user.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.user.search.post>[0]
          options?: Parameters<typeof client.api.user.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserTwoFactorRecoveryCodeUserIdQueryKey(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
) {
  return ['api', '/api/user/two-factor/recovery-code/{userId}', params] as const
}

export function getApiUserTwoFactorRecoveryCodeUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserTwoFactorRecoveryCodeUserIdQueryKey>
  >({
    queryKey: getApiUserTwoFactorRecoveryCodeUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user['two-factor']
        ['recovery-code'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserTwoFactorRecoveryCodeUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserTwoFactorRecoveryCodeUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUserTwoFactorRecoveryCodeUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUserTwoFactorRecoveryCodeUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserTwoFactorRecoveryCodeUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUserTwoFactorRecoveryCodeUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUserTwoFactorRecoveryCodeUserIdMutationKey() {
  return ['api', '/api/user/two-factor/recovery-code/{userId}', 'POST'] as const
}

export function getPostApiUserTwoFactorRecoveryCodeUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserTwoFactorRecoveryCodeUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['two-factor']
        ['recovery-code'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserTwoFactorRecoveryCodeUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.user)['two-factor']['recovery-code']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.user)['two-factor']['recovery-code']>['post']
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
  const mutationDefaults = getPostApiUserTwoFactorRecoveryCodeUserIdMutationOptions<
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

export function getPutApiUserTwoFactorUserIdMutationKey() {
  return ['api', '/api/user/two-factor/{userId}', 'PUT'] as const
}

export function getPutApiUserTwoFactorUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.user)['two-factor']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserTwoFactorUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['two-factor'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserTwoFactorUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiUserTwoFactorUserIdMutationKey() {
  return ['api', '/api/user/two-factor/{userId}', 'POST'] as const
}

export function getPostApiUserTwoFactorUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.user)['two-factor']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserTwoFactorUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['two-factor'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserTwoFactorUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiUserTwoFactorUserIdMutationKey() {
  return ['api', '/api/user/two-factor/{userId}', 'DELETE'] as const
}

export function getDeleteApiUserTwoFactorUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.user)['two-factor']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserTwoFactorUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['two-factor'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserTwoFactorUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.user)['two-factor']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.user)['two-factor']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api.user)['two-factor']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserTwoFactorUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiUserVerifyEmailMutationKey() {
  return ['api', '/api/user/verify-email', 'PUT'] as const
}

export function getPutApiUserVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.user)['verify-email']['put']>[0]
      options?: Parameters<(typeof client.api.user)['verify-email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['verify-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['verify-email']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.user)['verify-email']['put']>[0]
          options?: Parameters<(typeof client.api.user)['verify-email']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserVerifyEmailMutationKey() {
  return ['api', '/api/user/verify-email', 'POST'] as const
}

export function getPostApiUserVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.user)['verify-email']['post']>[0]
      options?: Parameters<(typeof client.api.user)['verify-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['verify-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.user)['verify-email']['post']>[0]
          options?: Parameters<(typeof client.api.user)['verify-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiUserVerifyRegistrationMutationKey() {
  return ['api', '/api/user/verify-registration', 'PUT'] as const
}

export function getPutApiUserVerifyRegistrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.user)['verify-registration']['put']>[0]
      options?: Parameters<(typeof client.api.user)['verify-registration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserVerifyRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['verify-registration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserVerifyRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['verify-registration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.user)['verify-registration']['put']>[0]
          options?: Parameters<(typeof client.api.user)['verify-registration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserVerifyRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserVerifyRegistrationMutationKey() {
  return ['api', '/api/user/verify-registration', 'POST'] as const
}

export function getPostApiUserVerifyRegistrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.user)['verify-registration']['post']>[0]
      options?: Parameters<(typeof client.api.user)['verify-registration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserVerifyRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user['verify-registration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserVerifyRegistration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.user)['verify-registration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.user)['verify-registration']['post']>[0]
          options?: Parameters<(typeof client.api.user)['verify-registration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserVerifyRegistrationMutationOptions<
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

export function getApiUserUserIdQueryKey(params: Parameters<typeof client.api.user>[0]) {
  return ['api', '/api/user/{userId}', params] as const
}

export function getApiUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: Parameters<ReturnType<typeof client.api.user>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserUserIdQueryKey>
  >({
    queryKey: getApiUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiUserUserIdMutationKey() {
  return ['api', '/api/user/{userId}', 'PUT'] as const
}

export function getPutApiUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUserUserIdMutationKey() {
  return ['api', '/api/user/{userId}', 'POST'] as const
}

export function getPostApiUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiUserUserIdMutationKey() {
  return ['api', '/api/user/{userId}', 'DELETE'] as const
}

export function getDeleteApiUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiUserUserIdMutationKey() {
  return ['api', '/api/user/{userId}', 'PATCH'] as const
}

export function getPatchApiUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.user>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.user>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.user>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.user>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebauthnQueryKey(options?: Parameters<typeof client.api.webauthn.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webauthn', keyArgs] as const
}

export function getApiWebauthnQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webauthn.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebauthnQueryKey>
  >({
    queryKey: getApiWebauthnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webauthn.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebauthn<
  TData = Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebauthnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webauthn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebauthnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebauthn<
  TData = Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webauthn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebauthnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webauthn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebauthnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiWebauthnMutationKey() {
  return ['api', '/api/webauthn', 'DELETE'] as const
}

export function getDeleteApiWebauthnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.webauthn.delete>[0]
      options?: Parameters<typeof client.api.webauthn.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebauthnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebauthn<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.webauthn.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.webauthn.delete>[0]
          options?: Parameters<typeof client.api.webauthn.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWebauthnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebauthnAssertMutationKey() {
  return ['api', '/api/webauthn/assert', 'POST'] as const
}

export function getPostApiWebauthnAssertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.assert.post>[0]
      options?: Parameters<typeof client.api.webauthn.assert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnAssertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.assert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnAssert<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.assert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.assert.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.assert.post>[0]
          options?: Parameters<typeof client.api.webauthn.assert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnAssertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebauthnImportMutationKey() {
  return ['api', '/api/webauthn/import', 'POST'] as const
}

export function getPostApiWebauthnImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.import.post>[0]
      options?: Parameters<typeof client.api.webauthn.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.import.post>[0]
          options?: Parameters<typeof client.api.webauthn.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebauthnLoginMutationKey() {
  return ['api', '/api/webauthn/login', 'POST'] as const
}

export function getPostApiWebauthnLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.login.post>[0]
      options?: Parameters<typeof client.api.webauthn.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.login.post>[0]
          options?: Parameters<typeof client.api.webauthn.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebauthnRegisterCompleteMutationKey() {
  return ['api', '/api/webauthn/register/complete', 'POST'] as const
}

export function getPostApiWebauthnRegisterCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.register.complete.post>[0]
      options?: Parameters<typeof client.api.webauthn.register.complete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnRegisterCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.register.complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnRegisterComplete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.register.complete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.register.complete.post>[0]
          options?: Parameters<typeof client.api.webauthn.register.complete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnRegisterCompleteMutationOptions<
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

export function getPostApiWebauthnRegisterStartMutationKey() {
  return ['api', '/api/webauthn/register/start', 'POST'] as const
}

export function getPostApiWebauthnRegisterStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.register.start.post>[0]
      options?: Parameters<typeof client.api.webauthn.register.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnRegisterStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.register.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnRegisterStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.register.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.register.start.post>[0]
          options?: Parameters<typeof client.api.webauthn.register.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnRegisterStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebauthnStartMutationKey() {
  return ['api', '/api/webauthn/start', 'POST'] as const
}

export function getPostApiWebauthnStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webauthn.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webauthn.start.post>[0]
      options?: Parameters<typeof client.api.webauthn.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebauthnStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebauthnStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webauthn.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webauthn.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webauthn.start.post>[0]
          options?: Parameters<typeof client.api.webauthn.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebauthnStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebauthnIdQueryKey(params: Parameters<typeof client.api.webauthn>[0]) {
  return ['api', '/api/webauthn/{id}', params] as const
}

export function getApiWebauthnIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: Parameters<ReturnType<typeof client.api.webauthn>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebauthnIdQueryKey>
  >({
    queryKey: getApiWebauthnIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webauthn(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebauthnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebauthnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webauthn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebauthnIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebauthnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebauthnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webauthn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebauthnIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiWebauthnIdMutationKey() {
  return ['api', '/api/webauthn/{id}', 'DELETE'] as const
}

export function getDeleteApiWebauthnIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webauthn>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebauthnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webauthn(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebauthnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webauthn>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webauthn>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.webauthn>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWebauthnIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhookQueryKey() {
  return ['api', '/api/webhook'] as const
}

export function getApiWebhookQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhook.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhookQueryKey>
  >({
    queryKey: getApiWebhookQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhook.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWebhookMutationKey() {
  return ['api', '/api/webhook', 'POST'] as const
}

export function getPostApiWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webhook.post>[0]
      options?: Parameters<typeof client.api.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhook.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.webhook.post>[0]
          options?: Parameters<typeof client.api.webhook.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhookSearchQueryKey(
  options?: Parameters<typeof client.api.webhook.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhook/search', keyArgs] as const
}

export function getApiWebhookSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhook.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhook.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhookSearchQueryKey>
  >({
    queryKey: getApiWebhookSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhook.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhookSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhook.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhook.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhookSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhookSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhook.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhook.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhook.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhookSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWebhookSearchMutationKey() {
  return ['api', '/api/webhook/search', 'POST'] as const
}

export function getPostApiWebhookSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhook.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webhook.search.post>[0]
      options?: Parameters<typeof client.api.webhook.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhookSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhookSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhook.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webhook.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.webhook.search.post>[0]
          options?: Parameters<typeof client.api.webhook.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhookSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhookWebhookIdQueryKey(params: Parameters<typeof client.api.webhook>[0]) {
  return ['api', '/api/webhook/{webhookId}', params] as const
}

export function getApiWebhookWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: Parameters<ReturnType<typeof client.api.webhook>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhookWebhookIdQueryKey>
  >({
    queryKey: getApiWebhookWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhook(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhookWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhook>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWebhookWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWebhookWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhookWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhook>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWebhookWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiWebhookWebhookIdMutationKey() {
  return ['api', '/api/webhook/{webhookId}', 'PUT'] as const
}

export function getPutApiWebhookWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhook>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhook>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhook>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.webhook>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhook>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiWebhookWebhookIdMutationKey() {
  return ['api', '/api/webhook/{webhookId}', 'POST'] as const
}

export function getPostApiWebhookWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhook>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhook>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhook>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.webhook>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhook>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiWebhookWebhookIdMutationKey() {
  return ['api', '/api/webhook/{webhookId}', 'DELETE'] as const
}

export function getDeleteApiWebhookWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhook>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhook>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiWebhookWebhookIdMutationKey() {
  return ['api', '/api/webhook/{webhookId}', 'PATCH'] as const
}

export function getPatchApiWebhookWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhook>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhook>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhook>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhook(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWebhookWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhook>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhook>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.webhook>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhook>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostOauth2DeviceApproveMutationKey() {
  return ['oauth2', '/oauth2/device/approve', 'POST'] as const
}

export function getPostOauth2DeviceApproveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.approve.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.device.approve.post>[0]
      options?: Parameters<typeof client.oauth2.device.approve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2DeviceApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.device.approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2DeviceApprove<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.approve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth2.device.approve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.device.approve.post>[0]
          options?: Parameters<typeof client.oauth2.device.approve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2DeviceApproveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth2DeviceUserCodeMutationKey() {
  return ['oauth2', '/oauth2/device/user-code', 'POST'] as const
}

export function getPostOauth2DeviceUserCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[0]
      options?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2DeviceUserCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.device['user-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2DeviceUserCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.oauth2.device)['user-code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[0]
          options?: Parameters<(typeof client.oauth2.device)['user-code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2DeviceUserCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth2DeviceValidateQueryKey(
  options?: Parameters<typeof client.oauth2.device.validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/device/validate', keyArgs] as const
}

export function getOauth2DeviceValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.device.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2DeviceValidateQueryKey>
  >({
    queryKey: getOauth2DeviceValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.device.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauth2DeviceValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauth2DeviceValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.device.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauth2DeviceValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauth2DeviceValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth2.device.validate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauth2DeviceValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.device.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauth2DeviceValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauth2DeviceAuthorizeMutationKey() {
  return ['oauth2', '/oauth2/device_authorize', 'POST'] as const
}

export function getPostOauth2DeviceAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.device_authorize.post>[0]
      options?: Parameters<typeof client.oauth2.device_authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2DeviceAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.device_authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2DeviceAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth2.device_authorize.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.device_authorize.post>[0]
          options?: Parameters<typeof client.oauth2.device_authorize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2DeviceAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth2IntrospectMutationKey() {
  return ['oauth2', '/oauth2/introspect', 'POST'] as const
}

export function getPostOauth2IntrospectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.introspect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.introspect.post>[0]
      options?: Parameters<typeof client.oauth2.introspect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2IntrospectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.introspect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Introspect<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.introspect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.introspect.post>[0]
          options?: Parameters<typeof client.oauth2.introspect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2IntrospectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.token.post>[0]
          options?: Parameters<typeof client.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth2UserinfoQueryKey() {
  return ['oauth2', '/oauth2/userinfo'] as const
}

export function getOauth2UserinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.oauth2.userinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauth2UserinfoQueryKey>
  >({
    queryKey: getOauth2UserinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth2.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauth2Userinfo<
  TData = Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauth2UserinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauth2UserinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauth2Userinfo<
  TData = Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.userinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauth2UserinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth2.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauth2UserinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
