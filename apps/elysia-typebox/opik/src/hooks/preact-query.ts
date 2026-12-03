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

export function getIsAliveKey() {
  return ['is-alive'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOpikKey() {
  return ['opik'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getOauthAuthorizeQueryKey(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeQueryKey>
  >({
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauthAuthorizeMutationKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function getPostOauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.authorize.post>[0]
          options?: Parameters<typeof client.oauth.authorize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthAuthorizeContextQueryKey(
  options: Parameters<typeof client.oauth.authorize.context.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize/context', keyArgs] as const
}

export function getOauthAuthorizeContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.context.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.authorize.context.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeContextQueryKey>
  >({
    queryKey: getOauthAuthorizeContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.context.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthAuthorizeContext<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.context.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOauthAuthorizeContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthAuthorizeContext<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.context.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOauthAuthorizeContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWellKnownOauthAuthorizationServerQueryKey() {
  return ['.well-known', '/.well-known/oauth-authorization-server'] as const
}

export function getWellKnownOauthAuthorizationServerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['oauth-authorization-server']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownOauthAuthorizationServerQueryKey>
  >({
    queryKey: getWellKnownOauthAuthorizationServerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['oauth-authorization-server'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellKnownOauthAuthorizationServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOauthAuthorizationServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['oauth-authorization-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWellKnownOauthAuthorizationServerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWellKnownOauthAuthorizationServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownOauthAuthorizationServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['oauth-authorization-server']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWellKnownOauthAuthorizationServerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOauthRegisterMutationKey() {
  return ['oauth', '/oauth/register', 'POST'] as const
}

export function getPostOauthRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.register.post>[0]
      options?: Parameters<typeof client.oauth.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.register.post>[0]
          options?: Parameters<typeof client.oauth.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthRevokeMutationKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function getPostOauthRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.revoke.post>[0]
          options?: Parameters<typeof client.oauth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOpikAuthOauthMutationKey() {
  return ['opik', '/opik/auth-oauth', 'POST'] as const
}

export function getPostOpikAuthOauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.opik)['auth-oauth']['post']>[0]
      options?: Parameters<(typeof client.opik)['auth-oauth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOpikAuthOauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.opik['auth-oauth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOpikAuthOauth<
  TError = Exclude<Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.opik)['auth-oauth']['post']>[0]
          options?: Parameters<(typeof client.opik)['auth-oauth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOpikAuthOauthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1InternalAgentInsightsEnrollmentMutationKey() {
  return ['v1', '/v1/internal/agent-insights/enrollment', 'POST'] as const
}

export function getPostV1InternalAgentInsightsEnrollmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalAgentInsightsEnrollmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal['agent-insights'].enrollment.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalAgentInsightsEnrollment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[0]
          options?: Parameters<
            (typeof client.v1.internal)['agent-insights']['enrollment']['post']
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
  const mutationDefaults = getPostV1InternalAgentInsightsEnrollmentMutationOptions<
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

export function getPostV1InternalAnalyticsQueriesProjectsProjectIdMutationKey() {
  return ['v1', '/v1/internal/analytics-queries/projects/{projectId}', 'POST'] as const
}

export function getPostV1InternalAnalyticsQueriesProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.internal)['analytics-queries']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalAnalyticsQueriesProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal['analytics-queries']
        .projects(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalAnalyticsQueriesProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.internal)['analytics-queries']['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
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
  const mutationDefaults = getPostV1InternalAnalyticsQueriesProjectsProjectIdMutationOptions<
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

export function getPostV1InternalAnalyticsQueriesMutationKey() {
  return ['v1', '/v1/internal/analytics-queries', 'POST'] as const
}

export function getPostV1InternalAnalyticsQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalAnalyticsQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal['analytics-queries'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalAnalyticsQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[0]
          options?: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InternalAnalyticsQueriesMutationOptions<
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

export function getPostV1InternalDashboardSavedQueriesMutationKey() {
  return ['v1', '/v1/internal/dashboard-saved-queries', 'POST'] as const
}

export function getPostV1InternalDashboardSavedQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalDashboardSavedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal['dashboard-saved-queries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalDashboardSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[0]
          options?: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InternalDashboardSavedQueriesMutationOptions<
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

export function getV1InternalDashboardSavedQueriesIdQueryKey(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
) {
  return ['v1', '/v1/internal/dashboard-saved-queries/{id}', params] as const
}

export function getV1InternalDashboardSavedQueriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalDashboardSavedQueriesIdQueryKey>
  >({
    queryKey: getV1InternalDashboardSavedQueriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal['dashboard-saved-queries'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalDashboardSavedQueriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalDashboardSavedQueriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InternalDashboardSavedQueriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InternalDashboardSavedQueriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalDashboardSavedQueriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InternalDashboardSavedQueriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1InternalTopicsProjectsProjectIdResetMutationKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/reset', 'POST'] as const
}

export function getPostV1InternalTopicsProjectsProjectIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.internal.topics.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalTopicsProjectsProjectIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal.topics
        .projects(params)
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalTopicsProjectsProjectIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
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
  const mutationDefaults = getPostV1InternalTopicsProjectsProjectIdResetMutationOptions<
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

export function getPostV1InternalTopicsResetMutationKey() {
  return ['v1', '/v1/internal/topics/reset', 'POST'] as const
}

export function getPostV1InternalTopicsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.internal.topics.reset.post>[0]
      options: Parameters<typeof client.v1.internal.topics.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalTopicsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal.topics.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalTopicsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.internal.topics.reset.post>[0]
          options: Parameters<typeof client.v1.internal.topics.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InternalTopicsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1InternalTopicsProjectsProjectIdRunMutationKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/run', 'POST'] as const
}

export function getPostV1InternalTopicsProjectsProjectIdRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.internal.topics.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalTopicsProjectsProjectIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal.topics
        .projects(params)
        .run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalTopicsProjectsProjectIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.v1.internal.topics.projects>['run']['post']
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
  const mutationDefaults = getPostV1InternalTopicsProjectsProjectIdRunMutationOptions<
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

export function getPostV1InternalTopicsProjectsProjectIdNightMutationKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/night', 'POST'] as const
}

export function getPostV1InternalTopicsProjectsProjectIdNightMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.internal.topics.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalTopicsProjectsProjectIdNightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal.topics
        .projects(params)
        .night.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalTopicsProjectsProjectIdNight<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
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
  const mutationDefaults = getPostV1InternalTopicsProjectsProjectIdNightMutationOptions<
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

export function getPostV1InternalUsageProjectsMutationKey() {
  return ['v1', '/v1/internal/usage/projects', 'POST'] as const
}

export function getPostV1InternalUsageProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.internal.usage.projects.post>[0]
      options?: Parameters<typeof client.v1.internal.usage.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InternalUsageProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.internal.usage.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InternalUsageProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.internal.usage.projects.post>[0]
          options?: Parameters<typeof client.v1.internal.usage.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InternalUsageProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1InternalUsageBiDatasetsQueryKey() {
  return ['v1', '/v1/internal/usage/bi-datasets'] as const
}

export function getV1InternalUsageBiDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['bi-datasets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageBiDatasetsQueryKey>
  >({
    queryKey: getV1InternalUsageBiDatasetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['bi-datasets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageBiDatasets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InternalUsageBiDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageBiDatasets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InternalUsageBiDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1InternalUsageBiExperimentsQueryKey() {
  return ['v1', '/v1/internal/usage/bi-experiments'] as const
}

export function getV1InternalUsageBiExperimentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['bi-experiments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageBiExperimentsQueryKey>
  >({
    queryKey: getV1InternalUsageBiExperimentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['bi-experiments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageBiExperiments<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InternalUsageBiExperimentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageBiExperiments<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InternalUsageBiExperimentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1InternalUsageBiSpansQueryKey() {
  return ['v1', '/v1/internal/usage/bi-spans'] as const
}

export function getV1InternalUsageBiSpansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['bi-spans']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageBiSpansQueryKey>
  >({
    queryKey: getV1InternalUsageBiSpansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['bi-spans'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageBiSpans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-spans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InternalUsageBiSpansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageBiSpans<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-spans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InternalUsageBiSpansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1InternalUsageWorkspaceSpanCountsBreakdownQueryKey() {
  return ['v1', '/v1/internal/usage/workspace-span-counts-breakdown'] as const
}

export function getV1InternalUsageWorkspaceSpanCountsBreakdownQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsBreakdownQueryKey>
  >({
    queryKey: getV1InternalUsageWorkspaceSpanCountsBreakdownQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['workspace-span-counts-breakdown'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageWorkspaceSpanCountsBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsBreakdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InternalUsageWorkspaceSpanCountsBreakdownQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageWorkspaceSpanCountsBreakdown<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsBreakdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InternalUsageWorkspaceSpanCountsBreakdownQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1InternalUsageWorkspaceSpanCountsQueryKey() {
  return ['v1', '/v1/internal/usage/workspace-span-counts'] as const
}

export function getV1InternalUsageWorkspaceSpanCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsQueryKey>
  >({
    queryKey: getV1InternalUsageWorkspaceSpanCountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['workspace-span-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageWorkspaceSpanCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InternalUsageWorkspaceSpanCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageWorkspaceSpanCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceSpanCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InternalUsageWorkspaceSpanCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1InternalUsageBiTracesQueryKey() {
  return ['v1', '/v1/internal/usage/bi-traces'] as const
}

export function getV1InternalUsageBiTracesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['bi-traces']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageBiTracesQueryKey>
  >({
    queryKey: getV1InternalUsageBiTracesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['bi-traces'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageBiTraces<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiTracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-traces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InternalUsageBiTracesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageBiTraces<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageBiTracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['bi-traces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InternalUsageBiTracesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1InternalUsageWorkspaceTraceCountsQueryKey() {
  return ['v1', '/v1/internal/usage/workspace-trace-counts'] as const
}

export function getV1InternalUsageWorkspaceTraceCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InternalUsageWorkspaceTraceCountsQueryKey>
  >({
    queryKey: getV1InternalUsageWorkspaceTraceCountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.internal.usage['workspace-trace-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InternalUsageWorkspaceTraceCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceTraceCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1InternalUsageWorkspaceTraceCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1InternalUsageWorkspaceTraceCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InternalUsageWorkspaceTraceCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1InternalUsageWorkspaceTraceCountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAgentConfigsBlueprintsMutationKey() {
  return ['v1', '/v1/private/agent-configs/blueprints', 'POST'] as const
}

export function getPostV1PrivateAgentConfigsBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentConfigsBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentConfigsBlueprints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAgentConfigsBlueprintsMutationOptions<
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

export function getPatchV1PrivateAgentConfigsBlueprintsMutationKey() {
  return ['v1', '/v1/private/agent-configs/blueprints', 'PATCH'] as const
}

export function getPatchV1PrivateAgentConfigsBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateAgentConfigsBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateAgentConfigsBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[0]
          options?: Parameters<
            (typeof client.v1.private)['agent-configs']['blueprints']['patch']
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
  const mutationDefaults = getPatchV1PrivateAgentConfigsBlueprintsMutationOptions<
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

export function getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdMutationKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/projects/{project_id}/masks/{mask_id}',
    'POST',
  ] as const
}

export function getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['projects']
            >['masks']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints
        .projects(params)
        .masks(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['projects']
                >['masks']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['projects']
              >['masks']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['projects']
              >['masks']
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
    getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdMutationOptions<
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

export function getPostV1PrivateAgentConfigsBlueprintsEnvironmentsMutationKey() {
  return ['v1', '/v1/private/agent-configs/blueprints/environments', 'POST'] as const
}

export function getPostV1PrivateAgentConfigsBlueprintsEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentConfigsBlueprintsEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints.environments.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentConfigsBlueprintsEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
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
  const mutationDefaults = getPostV1PrivateAgentConfigsBlueprintsEnvironmentsMutationOptions<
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

export function getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']
      >['projects']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']
      >['projects']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']
            >['projects']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryKey
    >
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints
        .environments(params)
        .projects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['environments']
                >['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']
        >['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['environments']
                >['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']
        >['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
    'PUT',
  ] as const
}

export function getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']
            >['projects']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints
        .environments(params)
        .projects(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['environments']
                >['projects']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['environments']
              >['projects']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['environments']
              >['projects']
            >['put']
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
    getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationOptions<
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

export function getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']
            >['projects']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints
        .environments(params)
        .projects(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']
          >['projects']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['environments']
                >['projects']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['environments']
              >['projects']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['environments']
              >['projects']
            >['delete']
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
    getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdMutationOptions<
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

export function getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-configs/blueprints/{blueprint_id}', params, keyArgs] as const
}

export function getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryKey>
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs']
        .blueprints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsBlueprintId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsBlueprintId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsBlueprintIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/projects/{project_id}/names/{name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['projects']
            >['names']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryKey>
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints
        .projects(params)
        .names(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['projects']
                >['names']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v1.private)['agent-configs']['blueprints']['projects']
                >['names']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryKey(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/history/projects/{project_id}',
    params,
    keyArgs,
  ] as const
}

export function getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryKey>
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints.history
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
) {
  return ['v1', '/v1/private/agent-configs/blueprints/{blueprint_id}/deltas', params] as const
}

export function getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryKey>
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs']
        .blueprints(params)
        .deltas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryKey(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/latest/projects/{project_id}',
    params,
    keyArgs,
  ] as const
}

export function getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryKey>
  >({
    queryKey: getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints.latest
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAgentConfigsBlueprintsRemoveKeysMutationKey() {
  return ['v1', '/v1/private/agent-configs/blueprints/remove-keys', 'POST'] as const
}

export function getPostV1PrivateAgentConfigsBlueprintsRemoveKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentConfigsBlueprintsRemoveKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-configs'].blueprints[
        'remove-keys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentConfigsBlueprintsRemoveKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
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
  const mutationDefaults = getPostV1PrivateAgentConfigsBlueprintsRemoveKeysMutationOptions<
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

export function getV1PrivateAgentInsightsJobsProjectIdQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
) {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', params] as const
}

export function getV1PrivateAgentInsightsJobsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentInsightsJobsProjectIdQueryKey>
  >({
    queryKey: getV1PrivateAgentInsightsJobsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentInsightsJobsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsJobsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAgentInsightsJobsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentInsightsJobsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsJobsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentInsightsJobsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAgentInsightsJobsProjectIdMutationKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', 'POST'] as const
}

export function getPostV1PrivateAgentInsightsJobsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentInsightsJobsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .jobs(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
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
  const mutationDefaults = getPostV1PrivateAgentInsightsJobsProjectIdMutationOptions<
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

export function getPatchV1PrivateAgentInsightsJobsProjectIdMutationKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', 'PATCH'] as const
}

export function getPatchV1PrivateAgentInsightsJobsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateAgentInsightsJobsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .jobs(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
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
  const mutationDefaults = getPatchV1PrivateAgentInsightsJobsProjectIdMutationOptions<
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

export function getPostV1PrivateAgentInsightsJobsProjectIdTriggerMutationKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}/trigger', 'POST'] as const
}

export function getPostV1PrivateAgentInsightsJobsProjectIdTriggerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentInsightsJobsProjectIdTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .jobs(params)
        .trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentInsightsJobsProjectIdTrigger<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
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
  const mutationDefaults = getPostV1PrivateAgentInsightsJobsProjectIdTriggerMutationOptions<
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

export function getPutV1PrivateAgentInsightsJobsProjectIdGuidanceMutationKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}/guidance', 'PUT'] as const
}

export function getPutV1PrivateAgentInsightsJobsProjectIdGuidanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateAgentInsightsJobsProjectIdGuidanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .jobs(params)
        .guidance.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAgentInsightsJobsProjectIdGuidance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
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
  const mutationDefaults = getPutV1PrivateAgentInsightsJobsProjectIdGuidanceMutationOptions<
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

export function getV1PrivateAgentInsightsIssuesQueryKey(
  options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-insights/issues', keyArgs] as const
}

export function getV1PrivateAgentInsightsIssuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentInsightsIssuesQueryKey>
  >({
    queryKey: getV1PrivateAgentInsightsIssuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-insights'].issues.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentInsightsIssues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PrivateAgentInsightsIssuesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentInsightsIssues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentInsightsIssuesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAgentInsightsIssuesMutationKey() {
  return ['v1', '/v1/private/agent-insights/issues', 'POST'] as const
}

export function getPostV1PrivateAgentInsightsIssuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAgentInsightsIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights'].issues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAgentInsightsIssues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAgentInsightsIssuesMutationOptions<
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

export function getV1PrivateAgentInsightsIssuesIssueIdQueryKey(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-insights/issues/{issue_id}', params, keyArgs] as const
}

export function getV1PrivateAgentInsightsIssuesIssueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAgentInsightsIssuesIssueIdQueryKey>
  >({
    queryKey: getV1PrivateAgentInsightsIssuesIssueIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .issues(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAgentInsightsIssuesIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsIssuesIssueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PrivateAgentInsightsIssuesIssueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAgentInsightsIssuesIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAgentInsightsIssuesIssueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PrivateAgentInsightsIssuesIssueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateAgentInsightsIssuesIssueIdMutationKey() {
  return ['v1', '/v1/private/agent-insights/issues/{issue_id}', 'PATCH'] as const
}

export function getPatchV1PrivateAgentInsightsIssuesIssueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateAgentInsightsIssuesIssueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['agent-insights']
        .issues(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateAgentInsightsIssuesIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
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
  const mutationDefaults = getPatchV1PrivateAgentInsightsIssuesIssueIdMutationOptions<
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

export function getV1PrivateAlertsQueryKey(
  options?: Parameters<typeof client.v1.private.alerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/alerts', keyArgs] as const
}

export function getV1PrivateAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAlertsQueryKey>
  >({
    queryKey: getV1PrivateAlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAlerts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateAlerts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateAlertsMutationKey() {
  return ['v1', '/v1/private/alerts', 'POST'] as const
}

export function getPostV1PrivateAlertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.alerts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.alerts.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.alerts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.alerts.post>[0]
          options?: Parameters<typeof client.v1.private.alerts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAlertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateAlertsDeleteMutationKey() {
  return ['v1', '/v1/private/alerts/delete', 'POST'] as const
}

export function getPostV1PrivateAlertsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.alerts.delete.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAlertsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.alerts.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAlertsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.alerts.delete.post>[0]
          options?: Parameters<typeof client.v1.private.alerts.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAlertsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateAlertsIdQueryKey(
  params: Parameters<typeof client.v1.private.alerts>[0],
) {
  return ['v1', '/v1/private/alerts/{id}', params] as const
}

export function getV1PrivateAlertsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.alerts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAlertsIdQueryKey>
  >({
    queryKey: getV1PrivateAlertsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .alerts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAlertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateAlertsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateAlertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateAlertsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivateAlertsIdMutationKey() {
  return ['v1', '/v1/private/alerts/{id}', 'PUT'] as const
}

export function getPutV1PrivateAlertsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateAlertsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.alerts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAlertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateAlertsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateAlertsWebhooksExamplesQueryKey(
  options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/alerts/webhooks/examples', keyArgs] as const
}

export function getV1PrivateAlertsWebhooksExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAlertsWebhooksExamplesQueryKey>
  >({
    queryKey: getV1PrivateAlertsWebhooksExamplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.alerts.webhooks.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAlertsWebhooksExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsWebhooksExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAlertsWebhooksExamplesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAlertsWebhooksExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAlertsWebhooksExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAlertsWebhooksExamplesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAlertsWebhooksTestsMutationKey() {
  return ['v1', '/v1/private/alerts/webhooks/tests', 'POST'] as const
}

export function getPostV1PrivateAlertsWebhooksTestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAlertsWebhooksTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.alerts.webhooks.tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAlertsWebhooksTests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[0]
          options?: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAlertsWebhooksTestsMutationOptions<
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

export function getPostV1PrivateAnalyticsQueriesMutationKey() {
  return ['v1', '/v1/private/analytics-queries', 'POST'] as const
}

export function getPostV1PrivateAnalyticsQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnalyticsQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['analytics-queries'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnalyticsQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAnalyticsQueriesMutationOptions<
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

export function getPostV1PrivateAnnotationQueuesIdItemsAddMutationKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/add', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesIdItemsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['annotation-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesIdItemsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'](params).items.add.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueuesIdItemsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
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
  const mutationDefaults = getPostV1PrivateAnnotationQueuesIdItemsAddMutationOptions<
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

export function getV1PrivateAnnotationQueuesQueryKey(
  options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/annotation-queues', keyArgs] as const
}

export function getV1PrivateAnnotationQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAnnotationQueuesQueryKey>
  >({
    queryKey: getV1PrivateAnnotationQueuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['annotation-queues'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAnnotationQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateAnnotationQueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateAnnotationQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateAnnotationQueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateAnnotationQueuesMutationKey() {
  return ['v1', '/v1/private/annotation-queues', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAnnotationQueuesMutationOptions<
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

export function getPostV1PrivateAnnotationQueuesBatchMutationKey() {
  return ['v1', '/v1/private/annotation-queues/batch', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueuesBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAnnotationQueuesBatchMutationOptions<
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

export function getPostV1PrivateAnnotationQueuesDeleteMutationKey() {
  return ['v1', '/v1/private/annotation-queues/delete', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'].delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueuesDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAnnotationQueuesDeleteMutationOptions<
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

export function getV1PrivateAnnotationQueuesIdQueryKey(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
) {
  return ['v1', '/v1/private/annotation-queues/{id}', params] as const
}

export function getV1PrivateAnnotationQueuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAnnotationQueuesIdQueryKey>
  >({
    queryKey: getV1PrivateAnnotationQueuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['annotation-queues'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAnnotationQueuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAnnotationQueuesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAnnotationQueuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAnnotationQueuesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateAnnotationQueuesIdMutationKey() {
  return ['v1', '/v1/private/annotation-queues/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateAnnotationQueuesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['annotation-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateAnnotationQueuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateAnnotationQueuesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']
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
  const mutationDefaults = getPatchV1PrivateAnnotationQueuesIdMutationOptions<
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

export function getV1PrivateAnnotationQueuesQueueIdLocksQueryKey(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
) {
  return ['v1', '/v1/private/annotation-queues/{queueId}/locks', params] as const
}

export function getV1PrivateAnnotationQueuesQueueIdLocksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAnnotationQueuesQueueIdLocksQueryKey>
  >({
    queryKey: getV1PrivateAnnotationQueuesQueueIdLocksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['annotation-queues'](params).locks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAnnotationQueuesQueueIdLocks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesQueueIdLocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAnnotationQueuesQueueIdLocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAnnotationQueuesQueueIdLocks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAnnotationQueuesQueueIdLocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAnnotationQueuesQueueIdLocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockMutationKey() {
  return ['v1', '/v1/private/annotation-queues/{queueId}/items/{itemId}/lock', 'PUT'] as const
}

export function getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
          >['lock']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
        >['lock']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
        >['lock']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'](params)
        .items(params2)
        .lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAnnotationQueuesQueueIdItemsItemIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
              >['lock']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
            >['lock']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']
            >['lock']['put']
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
  const mutationDefaults = getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockMutationOptions<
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

export function getPostV1PrivateAnnotationQueuesIdItemsDeleteMutationKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/delete', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesIdItemsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['annotation-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesIdItemsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'](
        params,
      ).items.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueuesIdItemsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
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
  const mutationDefaults = getPostV1PrivateAnnotationQueuesIdItemsDeleteMutationOptions<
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

export function getPostV1PrivateAnnotationQueuesIdItemsSearchMutationKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/search', 'POST'] as const
}

export function getPostV1PrivateAnnotationQueuesIdItemsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['annotation-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAnnotationQueuesIdItemsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['annotation-queues'](
        params,
      ).items.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAnnotationQueuesIdItemsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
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
  const mutationDefaults = getPostV1PrivateAnnotationQueuesIdItemsSearchMutationOptions<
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

export function getPutV1PrivateAssertionResultsMutationKey() {
  return ['v1', '/v1/private/assertion-results', 'PUT'] as const
}

export function getPutV1PrivateAssertionResultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['assertion-results']['put']>[0]
      options?: Parameters<(typeof client.v1.private)['assertion-results']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateAssertionResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['assertion-results'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAssertionResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['assertion-results']['put']>[0]
          options?: Parameters<(typeof client.v1.private)['assertion-results']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateAssertionResultsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateAttachmentListQueryKey(
  options: Parameters<typeof client.v1.private.attachment.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/attachment/list', keyArgs] as const
}

export function getV1PrivateAttachmentListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.private.attachment.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAttachmentListQueryKey>
  >({
    queryKey: getV1PrivateAttachmentListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.attachment.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAttachmentList<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAttachmentListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.attachment.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PrivateAttachmentListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateAttachmentList<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAttachmentListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.attachment.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PrivateAttachmentListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateAttachmentUploadCompleteMutationKey() {
  return ['v1', '/v1/private/attachment/upload-complete', 'POST'] as const
}

export function getPostV1PrivateAttachmentUploadCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[0]
      options?: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAttachmentUploadCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.attachment['upload-complete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAttachmentUploadComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[0]
          options?: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAttachmentUploadCompleteMutationOptions<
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

export function getPostV1PrivateAttachmentDeleteMutationKey() {
  return ['v1', '/v1/private/attachment/delete', 'POST'] as const
}

export function getPostV1PrivateAttachmentDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.attachment.delete.post>[0]
      options?: Parameters<typeof client.v1.private.attachment.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAttachmentDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.attachment.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAttachmentDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.attachment.delete.post>[0]
          options?: Parameters<typeof client.v1.private.attachment.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAttachmentDeleteMutationOptions<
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

export function getV1PrivateAttachmentDownloadQueryKey(
  options: Parameters<typeof client.v1.private.attachment.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/attachment/download', keyArgs] as const
}

export function getV1PrivateAttachmentDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.private.attachment.download.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAttachmentDownloadQueryKey>
  >({
    queryKey: getV1PrivateAttachmentDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.attachment.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAttachmentDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAttachmentDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.attachment.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PrivateAttachmentDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAttachmentDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAttachmentDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.attachment.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PrivateAttachmentDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAttachmentUploadStartMutationKey() {
  return ['v1', '/v1/private/attachment/upload-start', 'POST'] as const
}

export function getPostV1PrivateAttachmentUploadStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[0]
      options?: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAttachmentUploadStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.attachment['upload-start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAttachmentUploadStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[0]
          options?: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAttachmentUploadStartMutationOptions<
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

export function getPutV1PrivateAttachmentUploadMutationKey() {
  return ['v1', '/v1/private/attachment/upload', 'PUT'] as const
}

export function getPutV1PrivateAttachmentUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.attachment.upload.put>[0]
      options: Parameters<typeof client.v1.private.attachment.upload.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateAttachmentUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.attachment.upload.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateAttachmentUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.attachment.upload.put>[0]
          options: Parameters<typeof client.v1.private.attachment.upload.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateAttachmentUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateAuthMutationKey() {
  return ['v1', '/v1/private/auth', 'POST'] as const
}

export function getPostV1PrivateAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.auth.post>[0]
      options?: Parameters<typeof client.v1.private.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.auth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.auth.post>[0]
          options?: Parameters<typeof client.v1.private.auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateAuthWorkspaceQueryKey() {
  return ['v1', '/v1/private/auth/workspace'] as const
}

export function getV1PrivateAuthWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.auth.workspace.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAuthWorkspaceQueryKey>
  >({
    queryKey: getV1PrivateAuthWorkspaceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.auth.workspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAuthWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAuthWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.auth.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateAuthWorkspaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateAuthWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAuthWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.auth.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateAuthWorkspaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PrivateAutomationsEvaluatorsQueryKey(
  options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators', keyArgs] as const
}

export function getV1PrivateAutomationsEvaluatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAutomationsEvaluatorsQueryKey>
  >({
    queryKey: getV1PrivateAutomationsEvaluatorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.automations.evaluators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAutomationsEvaluators<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAutomationsEvaluators<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateAutomationsEvaluatorsMutationKey() {
  return ['v1', '/v1/private/automations/evaluators', 'POST'] as const
}

export function getPostV1PrivateAutomationsEvaluatorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.automations.evaluators.post>[0]
      options?: Parameters<typeof client.v1.private.automations.evaluators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAutomationsEvaluatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.automations.evaluators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAutomationsEvaluators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.automations.evaluators.post>[0]
          options?: Parameters<typeof client.v1.private.automations.evaluators.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAutomationsEvaluatorsMutationOptions<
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

export function getPostV1PrivateAutomationsEvaluatorsDeleteMutationKey() {
  return ['v1', '/v1/private/automations/evaluators/delete', 'POST'] as const
}

export function getPostV1PrivateAutomationsEvaluatorsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[0]
      options?: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateAutomationsEvaluatorsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.automations.evaluators.delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateAutomationsEvaluatorsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[0]
          options?: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateAutomationsEvaluatorsDeleteMutationOptions<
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

export function getV1PrivateAutomationsEvaluatorsIdQueryKey(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators/{id}', params, keyArgs] as const
}

export function getV1PrivateAutomationsEvaluatorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdQueryKey>
  >({
    queryKey: getV1PrivateAutomationsEvaluatorsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.automations
        .evaluators(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAutomationsEvaluatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAutomationsEvaluatorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateAutomationsEvaluatorsIdMutationKey() {
  return ['v1', '/v1/private/automations/evaluators/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateAutomationsEvaluatorsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.automations.evaluators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateAutomationsEvaluatorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.automations
        .evaluators(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateAutomationsEvaluatorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.automations.evaluators>['patch']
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
  const mutationDefaults = getPatchV1PrivateAutomationsEvaluatorsIdMutationOptions<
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

export function getV1PrivateAutomationsEvaluatorsIdLogsQueryKey(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators/{id}/logs', params, keyArgs] as const
}

export function getV1PrivateAutomationsEvaluatorsIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdLogsQueryKey>
  >({
    queryKey: getV1PrivateAutomationsEvaluatorsIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.automations
        .evaluators(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAutomationsEvaluatorsIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAutomationsEvaluatorsIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryKey(
  params: Parameters<typeof client.v1.private.automations.evaluators.traces>[0],
) {
  return [
    'v1',
    '/v1/private/automations/evaluators/traces/{trace_id}/scoring-statuses',
    params,
  ] as const
}

export function getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators.traces>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.automations.evaluators.traces>['scoring-statuses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.private.automations.evaluators.traces
          >['scoring-statuses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryKey>
  >({
    queryKey: getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.automations.evaluators
        .traces(params)
        ['scoring-statuses'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators.traces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.automations.evaluators.traces
              >['scoring-statuses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators.traces>['scoring-statuses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.automations.evaluators.traces
        >['scoring-statuses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators.traces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.automations.evaluators.traces
              >['scoring-statuses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators.traces>['scoring-statuses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateChatCompletionsMutationKey() {
  return ['v1', '/v1/private/chat/completions', 'POST'] as const
}

export function getPostV1PrivateChatCompletionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.private.chat.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateChatCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateChatCompletions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.chat.completions.post>[0]
          options?: Parameters<typeof client.v1.private.chat.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateChatCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateDashboardsQueryKey(
  options?: Parameters<typeof client.v1.private.dashboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/dashboards', keyArgs] as const
}

export function getV1PrivateDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.dashboards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDashboardsQueryKey>
  >({
    queryKey: getV1PrivateDashboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDashboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateDashboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateDashboardsMutationKey() {
  return ['v1', '/v1/private/dashboards', 'POST'] as const
}

export function getPostV1PrivateDashboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.dashboards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.dashboards.post>[0]
      options?: Parameters<typeof client.v1.private.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.dashboards.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.dashboards.post>[0]
          options?: Parameters<typeof client.v1.private.dashboards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDashboardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateDashboardsDashboardIdQueryKey(
  params: Parameters<typeof client.v1.private.dashboards>[0],
) {
  return ['v1', '/v1/private/dashboards/{dashboardId}', params] as const
}

export function getV1PrivateDashboardsDashboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDashboardsDashboardIdQueryKey>
  >({
    queryKey: getV1PrivateDashboardsDashboardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .dashboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateDashboardsDashboardIdMutationKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}', 'DELETE'] as const
}

export function getDeleteV1PrivateDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.dashboards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateDashboardsDashboardIdMutationOptions<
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

export function getPatchV1PrivateDashboardsDashboardIdMutationKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}', 'PATCH'] as const
}

export function getPatchV1PrivateDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.dashboards(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateDashboardsDashboardIdMutationOptions<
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

export function getPostV1PrivateDashboardsDeleteBatchMutationKey() {
  return ['v1', '/v1/private/dashboards/delete-batch', 'POST'] as const
}

export function getPostV1PrivateDashboardsDeleteBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDashboardsDeleteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.dashboards['delete-batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDashboardsDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[0]
          options?: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDashboardsDeleteBatchMutationOptions<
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

export function getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryMutationKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}/widgets/{widgetId}/query', 'POST'] as const
}

export function getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.dashboards>['widgets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .dashboards(params)
        .widgets(params2)
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.dashboards>['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.dashboards>['widgets']
              >['query']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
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
  const mutationDefaults = getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryMutationOptions<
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

export function getPostV1PrivateDatasetsIdItemsChangesMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/items/changes', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdItemsChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdItemsChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items.changes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdItemsChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsIdItemsChangesMutationOptions<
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

export function getPatchV1PrivateDatasetsItemsBatchMutationKey() {
  return ['v1', '/v1/private/datasets/items/batch', 'PATCH'] as const
}

export function getPatchV1PrivateDatasetsItemsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.items.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.batch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateDatasetsItemsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items.batch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateDatasetsItemsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.items.batch.patch>[0]
          options?: Parameters<typeof client.v1.private.datasets.items.batch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateDatasetsItemsBatchMutationOptions<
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

export function getV1PrivateDatasetsQueryKey(
  options?: Parameters<typeof client.v1.private.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets', keyArgs] as const
}

export function getV1PrivateDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsMutationKey() {
  return ['v1', '/v1/private/datasets', 'POST'] as const
}

export function getPostV1PrivateDatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.post>[0]
          options?: Parameters<typeof client.v1.private.datasets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1PrivateDatasetsItemsMutationKey() {
  return ['v1', '/v1/private/datasets/items', 'PUT'] as const
}

export function getPutV1PrivateDatasetsItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.items.put>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateDatasetsItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateDatasetsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.items.put>[0]
          options?: Parameters<typeof client.v1.private.datasets.items.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateDatasetsItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsItemsFromCsvMutationKey() {
  return ['v1', '/v1/private/datasets/items/from-csv', 'POST'] as const
}

export function getPostV1PrivateDatasetsItemsFromCsvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsItemsFromCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items['from-csv'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsItemsFromCsv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[0]
          options?: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsItemsFromCsvMutationOptions<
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

export function getPostV1PrivateDatasetsItemsFromJsonMutationKey() {
  return ['v1', '/v1/private/datasets/items/from-json', 'POST'] as const
}

export function getPostV1PrivateDatasetsItemsFromJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsItemsFromJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items['from-json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsItemsFromJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[0]
          options?: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsItemsFromJsonMutationOptions<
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

export function getPostV1PrivateDatasetsDatasetIdItemsFromSpansMutationKey() {
  return ['v1', '/v1/private/datasets/{dataset_id}/items/from-spans', 'POST'] as const
}

export function getPostV1PrivateDatasetsDatasetIdItemsFromSpansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsDatasetIdItemsFromSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items['from-spans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsDatasetIdItemsFromSpans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsDatasetIdItemsFromSpansMutationOptions<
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

export function getPostV1PrivateDatasetsDatasetIdItemsFromTracesMutationKey() {
  return ['v1', '/v1/private/datasets/{dataset_id}/items/from-traces', 'POST'] as const
}

export function getPostV1PrivateDatasetsDatasetIdItemsFromTracesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsDatasetIdItemsFromTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items['from-traces'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsDatasetIdItemsFromTraces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsDatasetIdItemsFromTracesMutationOptions<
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

export function getV1PrivateDatasetsIdQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
) {
  return ['v1', '/v1/private/datasets/{id}', params] as const
}

export function getV1PrivateDatasetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateDatasetsIdMutationKey() {
  return ['v1', '/v1/private/datasets/{id}', 'PUT'] as const
}

export function getPutV1PrivateDatasetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateDatasetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateDatasetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateDatasetsIdMutationKey() {
  return ['v1', '/v1/private/datasets/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateDatasetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateDatasetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateDatasetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PrivateDatasetsDeleteMutationKey() {
  return ['v1', '/v1/private/datasets/delete', 'POST'] as const
}

export function getPostV1PrivateDatasetsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.delete.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.delete.post>[0]
          options?: Parameters<typeof client.v1.private.datasets.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsItemsDeleteMutationKey() {
  return ['v1', '/v1/private/datasets/items/delete', 'POST'] as const
}

export function getPostV1PrivateDatasetsItemsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.items.delete.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsItemsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsItemsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.items.delete.post>[0]
          options?: Parameters<typeof client.v1.private.datasets.items.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsItemsDeleteMutationOptions<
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

export function getPostV1PrivateDatasetsDeleteBatchMutationKey() {
  return ['v1', '/v1/private/datasets/delete-batch', 'POST'] as const
}

export function getPostV1PrivateDatasetsDeleteBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsDeleteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets['delete-batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[0]
          options?: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsDeleteBatchMutationOptions<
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

export function getV1PrivateDatasetsExportJobsJobIdDownloadQueryKey(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
) {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}/download', params] as const
}

export function getV1PrivateDatasetsExportJobsJobIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdDownloadQueryKey>
  >({
    queryKey: getV1PrivateDatasetsExportJobsJobIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.datasets['export-jobs'](params).download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsExportJobsJobIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsExportJobsJobIdDownloadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsExportJobsJobIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsExportJobsJobIdDownloadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsIdExpansionsMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/expansions', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdExpansionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdExpansionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .expansions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdExpansions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['expansions']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsIdExpansionsMutationOptions<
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

export function getV1PrivateDatasetsIdItemsExperimentsItemsQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items/experiments/items', params, keyArgs] as const
}

export function getV1PrivateDatasetsIdItemsExperimentsItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdItemsExperimentsItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items.experiments.items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdItemsExperimentsItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdItemsExperimentsItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsRetrieveMutationKey() {
  return ['v1', '/v1/private/datasets/retrieve', 'POST'] as const
}

export function getPostV1PrivateDatasetsRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.retrieve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.retrieve.post>[0]
          options?: Parameters<typeof client.v1.private.datasets.retrieve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsRetrieveMutationOptions<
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

export function getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items/experiments/items/stats', params, keyArgs] as const
}

export function getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.private.datasets
          >['items']['experiments']['items']['stats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items.experiments.items.stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdItemsExperimentsItemsStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.datasets
              >['items']['experiments']['items']['stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdItemsExperimentsItemsStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.datasets
              >['items']['experiments']['items']['stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateDatasetsExportJobsJobIdQueryKey(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
) {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}', params] as const
}

export function getV1PrivateDatasetsExportJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdQueryKey>
  >({
    queryKey: getV1PrivateDatasetsExportJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.datasets['export-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsExportJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsExportJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsExportJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsExportJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateDatasetsExportJobsQueryKey() {
  return ['v1', '/v1/private/datasets/export-jobs'] as const
}

export function getV1PrivateDatasetsExportJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private.datasets)['export-jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsExportJobsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsExportJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.datasets['export-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsExportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.datasets)['export-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsExportJobsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsExportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsExportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.datasets)['export-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsExportJobsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateDatasetsItemsItemIdQueryKey(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
) {
  return ['v1', '/v1/private/datasets/items/{itemId}', params] as const
}

export function getV1PrivateDatasetsItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsItemsItemIdQueryKey>
  >({
    queryKey: getV1PrivateDatasetsItemsItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.datasets
        .items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsItemsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsItemsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateDatasetsItemsItemIdMutationKey() {
  return ['v1', '/v1/private/datasets/items/{itemId}', 'PATCH'] as const
}

export function getPatchV1PrivateDatasetsItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets.items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateDatasetsItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateDatasetsItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateDatasetsItemsItemIdMutationOptions<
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

export function getV1PrivateDatasetsIdItemsQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items', params, keyArgs] as const
}

export function getV1PrivateDatasetsIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdItemsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<
    ReturnType<
      typeof client.v1.private.datasets
    >['items']['experiments']['items']['output']['columns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/datasets/{id}/items/experiments/items/output/columns',
    params,
    keyArgs,
  ] as const
}

export function getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<
    ReturnType<
      typeof client.v1.private.datasets
    >['items']['experiments']['items']['output']['columns']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.private.datasets
          >['items']['experiments']['items']['output']['columns']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .items.experiments.items.output.columns.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.datasets
              >['items']['experiments']['items']['output']['columns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v1.private.datasets
      >['items']['experiments']['items']['output']['columns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.private.datasets
        >['items']['experiments']['items']['output']['columns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.private.datasets
              >['items']['experiments']['items']['output']['columns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v1.private.datasets
      >['items']['experiments']['items']['output']['columns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateDatasetsExportJobsJobIdMarkViewedMutationKey() {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}/mark-viewed', 'PUT'] as const
}

export function getPutV1PrivateDatasetsExportJobsJobIdMarkViewedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateDatasetsExportJobsJobIdMarkViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets['export-jobs'](params)[
        'mark-viewed'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateDatasetsExportJobsJobIdMarkViewed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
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
  const mutationDefaults = getPutV1PrivateDatasetsExportJobsJobIdMarkViewedMutationOptions<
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

export function getPostV1PrivateDatasetsIdExportMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/export', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsIdExportMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PrivateDatasetsItemsExperimentsItemsStreamMutationKey() {
  return ['v1', '/v1/private/datasets/items/experiments/items/stream', 'POST'] as const
}

export function getPostV1PrivateDatasetsItemsExperimentsItemsStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsItemsExperimentsItemsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items.experiments.items.stream.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsItemsExperimentsItemsStream<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[0]
          options?: Parameters<
            typeof client.v1.private.datasets.items.experiments.items.stream.post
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
  const mutationDefaults = getPostV1PrivateDatasetsItemsExperimentsItemsStreamMutationOptions<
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

export function getPostV1PrivateDatasetsItemsStreamMutationKey() {
  return ['v1', '/v1/private/datasets/items/stream', 'POST'] as const
}

export function getPostV1PrivateDatasetsItemsStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.datasets.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsItemsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.datasets.items.stream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsItemsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.datasets.items.stream.post>[0]
          options?: Parameters<typeof client.v1.private.datasets.items.stream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateDatasetsItemsStreamMutationOptions<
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

export function getV1PrivateDatasetsIdVersionsDiffQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
) {
  return ['v1', '/v1/private/datasets/{id}/versions/diff', params] as const
}

export function getV1PrivateDatasetsIdVersionsDiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdVersionsDiffQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdVersionsDiffQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdVersionsDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdVersionsDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdVersionsDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdVersionsDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}/tags', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.private.datasets>['versions']['hash']
        >['tags']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.private.datasets>['versions']['hash']
          >['tags']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.private.datasets>['versions']['hash']
        >['tags']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.private.datasets>['versions']['hash']
        >['tags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.hash(params2)
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdVersionsHashVersionHashTags<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.private.datasets>['versions']['hash']
        >['tags']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.datasets>['versions']['hash']
              >['tags']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['versions']['hash']
            >['tags']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['versions']['hash']
            >['tags']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsMutationOptions<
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

export function getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/{versionHash}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions(params2)
        .tags(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
            >['delete']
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
  const mutationDefaults = getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagMutationOptions<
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

export function getV1PrivateDatasetsIdVersionsHashVersionHashQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
) {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}', params, params2] as const
}

export function getV1PrivateDatasetsIdVersionsHashVersionHashQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdVersionsHashVersionHashQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdVersionsHashVersionHashQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.hash(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdVersionsHashVersionHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsHashVersionHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdVersionsHashVersionHashQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdVersionsHashVersionHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsHashVersionHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdVersionsHashVersionHashQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateDatasetsIdVersionsHashVersionHashMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}', 'PATCH'] as const
}

export function getPatchV1PrivateDatasetsIdVersionsHashVersionHashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateDatasetsIdVersionsHashVersionHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.hash(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateDatasetsIdVersionsHashVersionHash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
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
  const mutationDefaults = getPatchV1PrivateDatasetsIdVersionsHashVersionHashMutationOptions<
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

export function getV1PrivateDatasetsIdVersionsQueryKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/versions', params, keyArgs] as const
}

export function getV1PrivateDatasetsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateDatasetsIdVersionsQueryKey>
  >({
    queryKey: getV1PrivateDatasetsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateDatasetsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateDatasetsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateDatasetsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateDatasetsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateDatasetsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateDatasetsIdVersionsRestoreMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/restore', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdVersionsRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdVersionsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdVersionsRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsIdVersionsRestoreMutationOptions<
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

export function getPostV1PrivateDatasetsIdVersionsRetrieveMutationKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/retrieve', 'POST'] as const
}

export function getPostV1PrivateDatasetsIdVersionsRetrieveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateDatasetsIdVersionsRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .datasets(params)
        .versions.retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateDatasetsIdVersionsRetrieve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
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
  const mutationDefaults = getPostV1PrivateDatasetsIdVersionsRetrieveMutationOptions<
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

export function getV1PrivateEnvironmentsQueryKey() {
  return ['v1', '/v1/private/environments'] as const
}

export function getV1PrivateEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.environments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateEnvironmentsQueryKey>
  >({
    queryKey: getV1PrivateEnvironmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.environments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.environments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateEnvironmentsMutationKey() {
  return ['v1', '/v1/private/environments', 'POST'] as const
}

export function getPostV1PrivateEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.environments.post>[0]
      options?: Parameters<typeof client.v1.private.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.environments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.environments.post>[0]
          options?: Parameters<typeof client.v1.private.environments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateEnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateEnvironmentsDeleteMutationKey() {
  return ['v1', '/v1/private/environments/delete', 'POST'] as const
}

export function getPostV1PrivateEnvironmentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.environments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.environments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateEnvironmentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.environments.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateEnvironmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.environments.delete.post>[0]
          options?: Parameters<typeof client.v1.private.environments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateEnvironmentsDeleteMutationOptions<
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

export function getV1PrivateEnvironmentsIdQueryKey(
  params: Parameters<typeof client.v1.private.environments>[0],
) {
  return ['v1', '/v1/private/environments/{id}', params] as const
}

export function getV1PrivateEnvironmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateEnvironmentsIdQueryKey>
  >({
    queryKey: getV1PrivateEnvironmentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateEnvironmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateEnvironmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateEnvironmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateEnvironmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateEnvironmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateEnvironmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateEnvironmentsIdMutationKey() {
  return ['v1', '/v1/private/environments/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateEnvironmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateEnvironmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.environments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateEnvironmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateEnvironmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1PrivateExperimentsBatchMutationKey() {
  return ['v1', '/v1/private/experiments/batch', 'PATCH'] as const
}

export function getPatchV1PrivateExperimentsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.experiments.batch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateExperimentsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.batch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateExperimentsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.batch.patch>[0]
          options?: Parameters<typeof client.v1.private.experiments.batch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateExperimentsBatchMutationOptions<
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

export function getPutV1PrivateExperimentsCancelMutationKey() {
  return ['v1', '/v1/private/experiments/cancel', 'PUT'] as const
}

export function getPutV1PrivateExperimentsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.cancel.put>[0]
      options?: Parameters<typeof client.v1.private.experiments.cancel.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateExperimentsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateExperimentsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.cancel.put>[0]
          options?: Parameters<typeof client.v1.private.experiments.cancel.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateExperimentsCancelMutationOptions<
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

export function getV1PrivateExperimentsQueryKey(
  options?: Parameters<typeof client.v1.private.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments', keyArgs] as const
}

export function getV1PrivateExperimentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.experiments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.experiments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsQueryKey>
  >({
    queryKey: getV1PrivateExperimentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.experiments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperiments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateExperimentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperiments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateExperimentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateExperimentsMutationKey() {
  return ['v1', '/v1/private/experiments', 'POST'] as const
}

export function getPostV1PrivateExperimentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateExperimentsItemsMutationKey() {
  return ['v1', '/v1/private/experiments/items', 'POST'] as const
}

export function getPostV1PrivateExperimentsItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.items.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.items.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsItemsMutationOptions<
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

export function getPostV1PrivateExperimentsItemsDeleteMutationKey() {
  return ['v1', '/v1/private/experiments/items/delete', 'POST'] as const
}

export function getPostV1PrivateExperimentsItemsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.items.delete.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsItemsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.items.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsItemsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.items.delete.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.items.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsItemsDeleteMutationOptions<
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

export function getPostV1PrivateExperimentsDeleteMutationKey() {
  return ['v1', '/v1/private/experiments/delete', 'POST'] as const
}

export function getPostV1PrivateExperimentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.delete.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsDeleteMutationOptions<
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

export function getPostV1PrivateExperimentsExecuteMutationKey() {
  return ['v1', '/v1/private/experiments/execute', 'POST'] as const
}

export function getPostV1PrivateExperimentsExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.execute.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.execute.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.execute.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsExecuteMutationOptions<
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

export function getPutV1PrivateExperimentsItemsBulkMutationKey() {
  return ['v1', '/v1/private/experiments/items/bulk', 'PUT'] as const
}

export function getPutV1PrivateExperimentsItemsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.items.bulk.put>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateExperimentsItemsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.items.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateExperimentsItemsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.items.bulk.put>[0]
          options?: Parameters<typeof client.v1.private.experiments.items.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateExperimentsItemsBulkMutationOptions<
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

export function getV1PrivateExperimentsFeedbackScoresNamesQueryKey(
  options?: Parameters<
    (typeof client.v1.private.experiments)['feedback-scores']['names']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/feedback-scores/names', keyArgs] as const
}

export function getV1PrivateExperimentsFeedbackScoresNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.private.experiments)['feedback-scores']['names']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsFeedbackScoresNamesQueryKey>
  >({
    queryKey: getV1PrivateExperimentsFeedbackScoresNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.experiments['feedback-scores'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperimentsFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private.experiments)['feedback-scores']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateExperimentsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperimentsFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private.experiments)['feedback-scores']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateExperimentsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateExperimentsGroupsQueryKey(
  options?: Parameters<typeof client.v1.private.experiments.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/groups', keyArgs] as const
}

export function getV1PrivateExperimentsGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.experiments.groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsGroupsQueryKey>
  >({
    queryKey: getV1PrivateExperimentsGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.experiments.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperimentsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateExperimentsGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperimentsGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateExperimentsGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PrivateExperimentsGroupsAggregationsQueryKey(
  options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/groups/aggregations', keyArgs] as const
}

export function getV1PrivateExperimentsGroupsAggregationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsGroupsAggregationsQueryKey>
  >({
    queryKey: getV1PrivateExperimentsGroupsAggregationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.experiments.groups.aggregations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperimentsGroupsAggregations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsGroupsAggregationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateExperimentsGroupsAggregationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperimentsGroupsAggregations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsGroupsAggregationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateExperimentsGroupsAggregationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateExperimentsFinishMutationKey() {
  return ['v1', '/v1/private/experiments/finish', 'POST'] as const
}

export function getPostV1PrivateExperimentsFinishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.finish.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.finish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsFinishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.finish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.finish.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.finish.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsFinishMutationOptions<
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

export function getV1PrivateExperimentsIdQueryKey(
  params: Parameters<typeof client.v1.private.experiments>[0],
) {
  return ['v1', '/v1/private/experiments/{id}', params] as const
}

export function getV1PrivateExperimentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.experiments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsIdQueryKey>
  >({
    queryKey: getV1PrivateExperimentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .experiments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperimentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.experiments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateExperimentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperimentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.experiments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateExperimentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateExperimentsIdMutationKey() {
  return ['v1', '/v1/private/experiments/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateExperimentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.experiments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateExperimentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateExperimentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateExperimentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1PrivateExperimentsItemsIdQueryKey(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
) {
  return ['v1', '/v1/private/experiments/items/{id}', params] as const
}

export function getV1PrivateExperimentsItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.experiments.items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateExperimentsItemsIdQueryKey>
  >({
    queryKey: getV1PrivateExperimentsItemsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.experiments
        .items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateExperimentsItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.experiments.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateExperimentsItemsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateExperimentsItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateExperimentsItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.experiments.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateExperimentsItemsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateExperimentsItemsStreamMutationKey() {
  return ['v1', '/v1/private/experiments/items/stream', 'POST'] as const
}

export function getPostV1PrivateExperimentsItemsStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsItemsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.items.stream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsItemsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.items.stream.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.items.stream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsItemsStreamMutationOptions<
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

export function getPostV1PrivateExperimentsStreamMutationKey() {
  return ['v1', '/v1/private/experiments/stream', 'POST'] as const
}

export function getPostV1PrivateExperimentsStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.experiments.stream.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateExperimentsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.experiments.stream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateExperimentsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.experiments.stream.post>[0]
          options?: Parameters<typeof client.v1.private.experiments.stream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateExperimentsStreamMutationOptions<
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

export function getV1PrivateFeedbackDefinitionsQueryKey(
  options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/feedback-definitions', keyArgs] as const
}

export function getV1PrivateFeedbackDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateFeedbackDefinitionsQueryKey>
  >({
    queryKey: getV1PrivateFeedbackDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['feedback-definitions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateFeedbackDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateFeedbackDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateFeedbackDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateFeedbackDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateFeedbackDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateFeedbackDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateFeedbackDefinitionsMutationKey() {
  return ['v1', '/v1/private/feedback-definitions', 'POST'] as const
}

export function getPostV1PrivateFeedbackDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateFeedbackDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['feedback-definitions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateFeedbackDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateFeedbackDefinitionsMutationOptions<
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

export function getV1PrivateFeedbackDefinitionsIdQueryKey(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
) {
  return ['v1', '/v1/private/feedback-definitions/{id}', params] as const
}

export function getV1PrivateFeedbackDefinitionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateFeedbackDefinitionsIdQueryKey>
  >({
    queryKey: getV1PrivateFeedbackDefinitionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['feedback-definitions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateFeedbackDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateFeedbackDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateFeedbackDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateFeedbackDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateFeedbackDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateFeedbackDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateFeedbackDefinitionsIdMutationKey() {
  return ['v1', '/v1/private/feedback-definitions/{id}', 'PUT'] as const
}

export function getPutV1PrivateFeedbackDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateFeedbackDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['feedback-definitions'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']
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
  const mutationDefaults = getPutV1PrivateFeedbackDefinitionsIdMutationOptions<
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

export function getDeleteV1PrivateFeedbackDefinitionsIdMutationKey() {
  return ['v1', '/v1/private/feedback-definitions/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateFeedbackDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateFeedbackDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['feedback-definitions'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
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
  const mutationDefaults = getDeleteV1PrivateFeedbackDefinitionsIdMutationOptions<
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

export function getPostV1PrivateFeedbackDefinitionsDeleteMutationKey() {
  return ['v1', '/v1/private/feedback-definitions/delete', 'POST'] as const
}

export function getPostV1PrivateFeedbackDefinitionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateFeedbackDefinitionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['feedback-definitions'].delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateFeedbackDefinitionsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[0]
          options?: Parameters<
            (typeof client.v1.private)['feedback-definitions']['delete']['post']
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
  const mutationDefaults = getPostV1PrivateFeedbackDefinitionsDeleteMutationOptions<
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

export function getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelMutationKey() {
  return ['v1', '/v1/private/guardrails/models/{id}/runs/{runId}/cancel', 'POST'] as const
}

export function getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.private.guardrails.models>['runs']
          >['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .runs(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrailsModelsIdRunsRunIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.guardrails.models>['runs']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.private.guardrails.models>['runs']
            >['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.private.guardrails.models>['runs']
            >['cancel']['post']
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
  const mutationDefaults = getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelMutationOptions<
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

export function getV1PrivateGuardrailsModelsQueryKey(
  options?: Parameters<typeof client.v1.private.guardrails.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/models', keyArgs] as const
}

export function getV1PrivateGuardrailsModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.guardrails.models.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsModelsQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.guardrails.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateGuardrailsModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.guardrails.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateGuardrailsModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateGuardrailsModelsMutationKey() {
  return ['v1', '/v1/private/guardrails/models', 'POST'] as const
}

export function getPostV1PrivateGuardrailsModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.guardrails.models.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrailsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.guardrails.models.post>[0]
          options?: Parameters<typeof client.v1.private.guardrails.models.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateGuardrailsModelsMutationOptions<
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

export function getV1PrivateGuardrailsModelsIdQueryKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
) {
  return ['v1', '/v1/private/guardrails/models/{id}', params] as const
}

export function getV1PrivateGuardrailsModelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsModelsIdQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsModelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsModelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateGuardrailsModelsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsModelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateGuardrailsModelsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateGuardrailsModelsIdMutationKey() {
  return ['v1', '/v1/private/guardrails/models/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateGuardrailsModelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.guardrails.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateGuardrailsModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateGuardrailsModelsIdMutationOptions<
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

export function getPatchV1PrivateGuardrailsModelsIdMutationKey() {
  return ['v1', '/v1/private/guardrails/models/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateGuardrailsModelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.guardrails.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateGuardrailsModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.models(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateGuardrailsModelsIdMutationOptions<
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

export function getV1PrivateGuardrailsModelsIdRunsQueryKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/models/{id}/runs', params, keyArgs] as const
}

export function getV1PrivateGuardrailsModelsIdRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsModelsIdRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsModelsIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateGuardrailsModelsIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsModelsIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateGuardrailsModelsIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateGuardrailsModelsIdRunsMutationKey() {
  return ['v1', '/v1/private/guardrails/models/{id}/runs', 'POST'] as const
}

export function getPostV1PrivateGuardrailsModelsIdRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.guardrails.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsModelsIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrailsModelsIdRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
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
  const mutationDefaults = getPostV1PrivateGuardrailsModelsIdRunsMutationOptions<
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

export function getV1PrivateGuardrailsModelsIdRunsRunIdQueryKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
) {
  return ['v1', '/v1/private/guardrails/models/{id}/runs/{runId}', params, params2] as const
}

export function getV1PrivateGuardrailsModelsIdRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsRunIdQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsModelsIdRunsRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails
        .models(params)
        .runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsModelsIdRunsRunId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateGuardrailsModelsIdRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsModelsIdRunsRunId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsModelsIdRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateGuardrailsModelsIdRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateGuardrailsPoliciesQueryKey(
  options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/policies', keyArgs] as const
}

export function getV1PrivateGuardrailsPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsPoliciesQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateGuardrailsPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsPolicies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateGuardrailsPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateGuardrailsPoliciesMutationKey() {
  return ['v1', '/v1/private/guardrails/policies', 'POST'] as const
}

export function getPostV1PrivateGuardrailsPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.guardrails.policies.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrailsPolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.guardrails.policies.post>[0]
          options?: Parameters<typeof client.v1.private.guardrails.policies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateGuardrailsPoliciesMutationOptions<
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

export function getV1PrivateGuardrailsPoliciesIdQueryKey(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
) {
  return ['v1', '/v1/private/guardrails/policies/{id}', params] as const
}

export function getV1PrivateGuardrailsPoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateGuardrailsPoliciesIdQueryKey>
  >({
    queryKey: getV1PrivateGuardrailsPoliciesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.guardrails
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateGuardrailsPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsPoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateGuardrailsPoliciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateGuardrailsPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateGuardrailsPoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateGuardrailsPoliciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateGuardrailsPoliciesIdMutationKey() {
  return ['v1', '/v1/private/guardrails/policies/{id}', 'PUT'] as const
}

export function getPutV1PrivateGuardrailsPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.guardrails.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateGuardrailsPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateGuardrailsPoliciesIdMutationOptions<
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

export function getDeleteV1PrivateGuardrailsPoliciesIdMutationKey() {
  return ['v1', '/v1/private/guardrails/policies/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateGuardrailsPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.guardrails.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateGuardrailsPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails
        .policies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.guardrails.policies>['delete']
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
  const mutationDefaults = getDeleteV1PrivateGuardrailsPoliciesIdMutationOptions<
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

export function getPostV1PrivateGuardrailsMutationKey() {
  return ['v1', '/v1/private/guardrails', 'POST'] as const
}

export function getPostV1PrivateGuardrailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.guardrails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.guardrails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.guardrails.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.guardrails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.guardrails.post>[0]
          options?: Parameters<typeof client.v1.private.guardrails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateGuardrailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateGuardrailsValidationsMutationKey() {
  return ['v1', '/v1/private/guardrails/validations', 'POST'] as const
}

export function getPostV1PrivateGuardrailsValidationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.guardrails.validations.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.validations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateGuardrailsValidationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.guardrails.validations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateGuardrailsValidations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.guardrails.validations.post>[0]
          options?: Parameters<typeof client.v1.private.guardrails.validations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateGuardrailsValidationsMutationOptions<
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

export function getV1PrivateInsightsViewsQueryKey(
  options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/insights-views', keyArgs] as const
}

export function getV1PrivateInsightsViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateInsightsViewsQueryKey>
  >({
    queryKey: getV1PrivateInsightsViewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['insights-views'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateInsightsViews<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateInsightsViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateInsightsViewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateInsightsViews<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateInsightsViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateInsightsViewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateInsightsViewsMutationKey() {
  return ['v1', '/v1/private/insights-views', 'POST'] as const
}

export function getPostV1PrivateInsightsViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['insights-views']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['insights-views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateInsightsViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['insights-views'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateInsightsViews<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['insights-views']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['insights-views']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateInsightsViewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateInsightsViewsInsightsViewIdQueryKey(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
) {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', params] as const
}

export function getV1PrivateInsightsViewsInsightsViewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateInsightsViewsInsightsViewIdQueryKey>
  >({
    queryKey: getV1PrivateInsightsViewsInsightsViewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['insights-views'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateInsightsViewsInsightsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateInsightsViewsInsightsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateInsightsViewsInsightsViewIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateInsightsViewsInsightsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateInsightsViewsInsightsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateInsightsViewsInsightsViewIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateInsightsViewsInsightsViewIdMutationKey() {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', 'DELETE'] as const
}

export function getDeleteV1PrivateInsightsViewsInsightsViewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['insights-views']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateInsightsViewsInsightsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['insights-views'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['insights-views']>['delete']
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
  const mutationDefaults = getDeleteV1PrivateInsightsViewsInsightsViewIdMutationOptions<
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

export function getPatchV1PrivateInsightsViewsInsightsViewIdMutationKey() {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', 'PATCH'] as const
}

export function getPatchV1PrivateInsightsViewsInsightsViewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['insights-views']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateInsightsViewsInsightsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['insights-views'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateInsightsViewsInsightsViewIdMutationOptions<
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

export function getPostV1PrivateInsightsViewsDeleteBatchMutationKey() {
  return ['v1', '/v1/private/insights-views/delete-batch', 'POST'] as const
}

export function getPostV1PrivateInsightsViewsDeleteBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateInsightsViewsDeleteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['insights-views']['delete-batch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateInsightsViewsDeleteBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[0]
          options?: Parameters<
            (typeof client.v1.private)['insights-views']['delete-batch']['post']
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
  const mutationDefaults = getPostV1PrivateInsightsViewsDeleteBatchMutationOptions<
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

export function getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryMutationKey() {
  return [
    'v1',
    '/v1/private/insights-views/{insightsViewId}/widgets/{widgetId}/query',
    'POST',
  ] as const
}

export function getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
        >['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['widgets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
          >['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
        >['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
        >['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['insights-views'](params)
        .widgets(params2)
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
        >['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
              >['query']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
            >['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['insights-views']>['widgets']
            >['query']['post']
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
    getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryMutationOptions<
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

export function getV1PrivateLlmModelsQueryKey() {
  return ['v1', '/v1/private/llm/models'] as const
}

export function getV1PrivateLlmModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.llm.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLlmModelsQueryKey>
  >({
    queryKey: getV1PrivateLlmModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.llm.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLlmModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.llm.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateLlmModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateLlmModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.llm.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateLlmModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PrivateLlmModelsProfilesQueryKey() {
  return ['v1', '/v1/private/llm/models/profiles'] as const
}

export function getV1PrivateLlmModelsProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.llm.models.profiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLlmModelsProfilesQueryKey>
  >({
    queryKey: getV1PrivateLlmModelsProfilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.llm.models.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLlmModelsProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmModelsProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.llm.models.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateLlmModelsProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateLlmModelsProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmModelsProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.llm.models.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateLlmModelsProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateLlmProviderKeyDeleteMutationKey() {
  return ['v1', '/v1/private/llm-provider-key/delete', 'POST'] as const
}

export function getPostV1PrivateLlmProviderKeyDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLlmProviderKeyDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['llm-provider-key'].delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLlmProviderKeyDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateLlmProviderKeyDeleteMutationOptions<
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

export function getV1PrivateLlmProviderKeyQueryKey() {
  return ['v1', '/v1/private/llm-provider-key'] as const
}

export function getV1PrivateLlmProviderKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['llm-provider-key']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLlmProviderKeyQueryKey>
  >({
    queryKey: getV1PrivateLlmProviderKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['llm-provider-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLlmProviderKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['llm-provider-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateLlmProviderKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateLlmProviderKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['llm-provider-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateLlmProviderKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateLlmProviderKeyMutationKey() {
  return ['v1', '/v1/private/llm-provider-key', 'POST'] as const
}

export function getPostV1PrivateLlmProviderKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLlmProviderKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['llm-provider-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLlmProviderKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateLlmProviderKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateLlmProviderKeyIdQueryKey(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
) {
  return ['v1', '/v1/private/llm-provider-key/{id}', params] as const
}

export function getV1PrivateLlmProviderKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLlmProviderKeyIdQueryKey>
  >({
    queryKey: getV1PrivateLlmProviderKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['llm-provider-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLlmProviderKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLlmProviderKeyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLlmProviderKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLlmProviderKeyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1PrivateLlmProviderKeyIdMutationKey() {
  return ['v1', '/v1/private/llm-provider-key/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateLlmProviderKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateLlmProviderKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['llm-provider-key'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateLlmProviderKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']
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
  const mutationDefaults = getPatchV1PrivateLlmProviderKeyIdMutationOptions<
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

export function getV1PrivateLlmProviderKeyOpenrouterRegionQueryKey() {
  return ['v1', '/v1/private/llm-provider-key/openrouter/region'] as const
}

export function getV1PrivateLlmProviderKeyOpenrouterRegionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLlmProviderKeyOpenrouterRegionQueryKey>
  >({
    queryKey: getV1PrivateLlmProviderKeyOpenrouterRegionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['llm-provider-key'].openrouter.region.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLlmProviderKeyOpenrouterRegion<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyOpenrouterRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLlmProviderKeyOpenrouterRegionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLlmProviderKeyOpenrouterRegion<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLlmProviderKeyOpenrouterRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLlmProviderKeyOpenrouterRegionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateLlmProviderKeyAuthConfigTestMutationKey() {
  return ['v1', '/v1/private/llm-provider-key/auth-config/test', 'POST'] as const
}

export function getPostV1PrivateLlmProviderKeyAuthConfigTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLlmProviderKeyAuthConfigTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['llm-provider-key']['auth-config'].test.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLlmProviderKeyAuthConfigTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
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
  const mutationDefaults = getPostV1PrivateLlmProviderKeyAuthConfigTestMutationOptions<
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

export function getV1PrivateLocalRunnersJobsJobIdLogsQueryKey(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/logs', params, keyArgs] as const
}

export function getV1PrivateLocalRunnersJobsJobIdLogsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdLogsQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersJobsJobIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners']
        .jobs(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunnersJobsJobIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLocalRunnersJobsJobIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunnersJobsJobIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLocalRunnersJobsJobIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateLocalRunnersJobsJobIdLogsMutationKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/logs', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersJobsJobIdLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersJobsJobIdLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners']
        .jobs(params)
        .logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersJobsJobIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersJobsJobIdLogsMutationOptions<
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

export function getPostV1PrivateLocalRunnersJobsJobIdCancelMutationKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/cancel', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners']
        .jobs(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersJobsJobIdCancelMutationOptions<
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

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/bridge/commands', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).bridge.commands.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersRunnerIdBridgeCommands<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsMutationOptions<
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

export function getPostV1PrivateLocalRunnersJobsMutationKey() {
  return ['v1', '/v1/private/local-runners/jobs', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'].jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateLocalRunnersJobsMutationOptions<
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

export function getV1PrivateLocalRunnersRunnerIdQueryKey(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
) {
  return ['v1', '/v1/private/local-runners/{runnerId}', params] as const
}

export function getV1PrivateLocalRunnersRunnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersRunnerIdQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersRunnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunnersRunnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunnersRunnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateLocalRunnersRunnerIdMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}', 'DELETE'] as const
}

export function getDeleteV1PrivateLocalRunnersRunnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateLocalRunnersRunnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateLocalRunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateLocalRunnersRunnerIdMutationOptions<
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

export function getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryKey(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/private/local-runners/{runnerId}/bridge/commands/{commandId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners'](params)
        .bridge.commands(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateLocalRunnersJobsJobIdQueryKey(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
) {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}', params] as const
}

export function getV1PrivateLocalRunnersJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners']
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunnersJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLocalRunnersJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunnersJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLocalRunnersJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateLocalRunnersRunnerIdHeartbeatsMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/heartbeats', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersRunnerIdHeartbeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersRunnerIdHeartbeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).heartbeats.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersRunnerIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersRunnerIdHeartbeatsMutationOptions<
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

export function getV1PrivateLocalRunnersRunnerIdJobsQueryKey(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners/{runnerId}/jobs', params, keyArgs] as const
}

export function getV1PrivateLocalRunnersRunnerIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersRunnerIdJobsQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersRunnerIdJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners'](params).jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunnersRunnerIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunnersRunnerIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersRunnerIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateLocalRunnersRunnerIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateLocalRunnersQueryKey(
  options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners', keyArgs] as const
}

export function getV1PrivateLocalRunnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateLocalRunnersQueryKey>
  >({
    queryKey: getV1PrivateLocalRunnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['local-runners'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateLocalRunners<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PrivateLocalRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateLocalRunners<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateLocalRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PrivateLocalRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/bridge/commands/next', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['local-runners']
        >['bridge']['commands']['next']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.private)['local-runners']
          >['bridge']['commands']['next']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1.private)['local-runners']
        >['bridge']['commands']['next']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1.private)['local-runners']
        >['bridge']['commands']['next']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](
        params,
      ).bridge.commands.next.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersRunnerIdBridgeCommandsNext<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['local-runners']
        >['bridge']['commands']['next']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.private)['local-runners']
              >['bridge']['commands']['next']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1.private)['local-runners']
            >['bridge']['commands']['next']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1.private)['local-runners']
            >['bridge']['commands']['next']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextMutationOptions<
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

export function getPostV1PrivateLocalRunnersRunnerIdJobsNextMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/jobs/next', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersRunnerIdJobsNextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersRunnerIdJobsNextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).jobs.next.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersRunnerIdJobsNext<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersRunnerIdJobsNextMutationOptions<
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

export function getPatchV1PrivateLocalRunnersRunnerIdChecklistMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/checklist', 'PATCH'] as const
}

export function getPatchV1PrivateLocalRunnersRunnerIdChecklistMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateLocalRunnersRunnerIdChecklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).checklist.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateLocalRunnersRunnerIdChecklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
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
  const mutationDefaults = getPatchV1PrivateLocalRunnersRunnerIdChecklistMutationOptions<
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

export function getPutV1PrivateLocalRunnersRunnerIdAgentsMutationKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/agents', 'PUT'] as const
}

export function getPutV1PrivateLocalRunnersRunnerIdAgentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateLocalRunnersRunnerIdAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params).agents.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateLocalRunnersRunnerIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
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
  const mutationDefaults = getPutV1PrivateLocalRunnersRunnerIdAgentsMutationOptions<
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

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsMutationKey() {
  return [
    'v1',
    '/v1/private/local-runners/{runnerId}/bridge/commands/{commandId}/results',
    'POST',
  ] as const
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['results']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
          >['results']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['results']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['results']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners'](params)
        .bridge.commands(params2)
        .results.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
        >['results']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
              >['results']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
            >['results']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
            >['results']['post']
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
    getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsMutationOptions<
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

export function getPostV1PrivateLocalRunnersJobsJobIdResultsMutationKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/results', 'POST'] as const
}

export function getPostV1PrivateLocalRunnersJobsJobIdResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateLocalRunnersJobsJobIdResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['local-runners']
        .jobs(params)
        .results.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateLocalRunnersJobsJobIdResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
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
  const mutationDefaults = getPostV1PrivateLocalRunnersJobsJobIdResultsMutationOptions<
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

export function getPostV1PrivateManualEvaluationSpansMutationKey() {
  return ['v1', '/v1/private/manual-evaluation/spans', 'POST'] as const
}

export function getPostV1PrivateManualEvaluationSpansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateManualEvaluationSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['manual-evaluation'].spans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateManualEvaluationSpans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateManualEvaluationSpansMutationOptions<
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

export function getPostV1PrivateManualEvaluationThreadsMutationKey() {
  return ['v1', '/v1/private/manual-evaluation/threads', 'POST'] as const
}

export function getPostV1PrivateManualEvaluationThreadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateManualEvaluationThreadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['manual-evaluation'].threads.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateManualEvaluationThreads<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[0]
          options?: Parameters<
            (typeof client.v1.private)['manual-evaluation']['threads']['post']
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
  const mutationDefaults = getPostV1PrivateManualEvaluationThreadsMutationOptions<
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

export function getPostV1PrivateManualEvaluationTracesMutationKey() {
  return ['v1', '/v1/private/manual-evaluation/traces', 'POST'] as const
}

export function getPostV1PrivateManualEvaluationTracesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateManualEvaluationTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['manual-evaluation'].traces.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateManualEvaluationTraces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateManualEvaluationTracesMutationOptions<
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

export function getPostV1PrivateOllamaModelsMutationKey() {
  return ['v1', '/v1/private/ollama/models', 'POST'] as const
}

export function getPostV1PrivateOllamaModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.ollama.models.post>[0]
      options?: Parameters<typeof client.v1.private.ollama.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateOllamaModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.ollama.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateOllamaModels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.ollama.models.post>[0]
          options?: Parameters<typeof client.v1.private.ollama.models.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateOllamaModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateOllamaTestConnectionMutationKey() {
  return ['v1', '/v1/private/ollama/test-connection', 'POST'] as const
}

export function getPostV1PrivateOllamaTestConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[0]
      options?: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateOllamaTestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.ollama['test-connection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateOllamaTestConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[0]
          options?: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateOllamaTestConnectionMutationOptions<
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

export function getV1PrivateOllieStateQueryKey() {
  return ['v1', '/v1/private/ollie/state'] as const
}

export function getV1PrivateOllieStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.ollie.state.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateOllieStateQueryKey>
  >({
    queryKey: getV1PrivateOllieStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.ollie.state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateOllieState<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOllieStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.ollie.state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateOllieStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateOllieState<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOllieStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.ollie.state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateOllieStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivateOllieStateMutationKey() {
  return ['v1', '/v1/private/ollie/state', 'PUT'] as const
}

export function getPutV1PrivateOllieStateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.ollie.state.put>[0]
      options?: Parameters<typeof client.v1.private.ollie.state.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateOllieStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.ollie.state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.ollie.state.put>[0]
          options?: Parameters<typeof client.v1.private.ollie.state.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateOllieStateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateOllieStateMutationKey() {
  return ['v1', '/v1/private/ollie/state', 'DELETE'] as const
}

export function getDeleteV1PrivateOllieStateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.private.ollie.state.delete>[0]
      options?: Parameters<typeof client.v1.private.ollie.state.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateOllieStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.ollie.state.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.private.ollie.state.delete>[0]
          options?: Parameters<typeof client.v1.private.ollie.state.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateOllieStateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateOtelV1TracesMutationKey() {
  return ['v1', '/v1/private/otel/v1/traces', 'POST'] as const
}

export function getPostV1PrivateOtelV1TracesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.otel.v1.traces.post>[0]
      options?: Parameters<typeof client.v1.private.otel.v1.traces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateOtelV1TracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.otel.v1.traces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateOtelV1Traces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.otel.v1.traces.post>[0]
          options?: Parameters<typeof client.v1.private.otel.v1.traces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateOtelV1TracesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateOptimizationsQueryKey(
  options?: Parameters<typeof client.v1.private.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/optimizations', keyArgs] as const
}

export function getV1PrivateOptimizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.optimizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateOptimizationsQueryKey>
  >({
    queryKey: getV1PrivateOptimizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.optimizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateOptimizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateOptimizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivateOptimizationsMutationKey() {
  return ['v1', '/v1/private/optimizations', 'PUT'] as const
}

export function getPutV1PrivateOptimizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.optimizations.put>[0]
      options?: Parameters<typeof client.v1.private.optimizations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateOptimizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.optimizations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.optimizations.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.optimizations.put>[0]
          options?: Parameters<typeof client.v1.private.optimizations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateOptimizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateOptimizationsMutationKey() {
  return ['v1', '/v1/private/optimizations', 'POST'] as const
}

export function getPostV1PrivateOptimizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.optimizations.post>[0]
      options?: Parameters<typeof client.v1.private.optimizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateOptimizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.optimizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.optimizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.optimizations.post>[0]
          options?: Parameters<typeof client.v1.private.optimizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateOptimizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateOptimizationsDeleteMutationKey() {
  return ['v1', '/v1/private/optimizations/delete', 'POST'] as const
}

export function getPostV1PrivateOptimizationsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.optimizations.delete.post>[0]
      options?: Parameters<typeof client.v1.private.optimizations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateOptimizationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.optimizations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateOptimizationsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.optimizations.delete.post>[0]
          options?: Parameters<typeof client.v1.private.optimizations.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateOptimizationsDeleteMutationOptions<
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

export function getV1PrivateOptimizationsIdQueryKey(
  params: Parameters<typeof client.v1.private.optimizations>[0],
) {
  return ['v1', '/v1/private/optimizations/{id}', params] as const
}

export function getV1PrivateOptimizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateOptimizationsIdQueryKey>
  >({
    queryKey: getV1PrivateOptimizationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .optimizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateOptimizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateOptimizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateOptimizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateOptimizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateOptimizationsIdMutationKey() {
  return ['v1', '/v1/private/optimizations/{id}', 'PUT'] as const
}

export function getPutV1PrivateOptimizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.optimizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateOptimizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.optimizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateOptimizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateOptimizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1PrivateOptimizationsStudioIdLogsQueryKey(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
) {
  return ['v1', '/v1/private/optimizations/studio/{id}/logs', params] as const
}

export function getV1PrivateOptimizationsStudioIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateOptimizationsStudioIdLogsQueryKey>
  >({
    queryKey: getV1PrivateOptimizationsStudioIdLogsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.optimizations
        .studio(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateOptimizationsStudioIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsStudioIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateOptimizationsStudioIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateOptimizationsStudioIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateOptimizationsStudioIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateOptimizationsStudioIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivatePairingSessionsSessionIdActivateMutationKey() {
  return ['v1', '/v1/private/pairing/sessions/{sessionId}/activate', 'POST'] as const
}

export function getPostV1PrivatePairingSessionsSessionIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.pairing.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePairingSessionsSessionIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.pairing
        .sessions(params)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePairingSessionsSessionIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.pairing.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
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
  const mutationDefaults = getPostV1PrivatePairingSessionsSessionIdActivateMutationOptions<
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

export function getPostV1PrivatePairingSessionsMutationKey() {
  return ['v1', '/v1/private/pairing/sessions', 'POST'] as const
}

export function getPostV1PrivatePairingSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.pairing.sessions.post>[0]
      options?: Parameters<typeof client.v1.private.pairing.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePairingSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.pairing.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePairingSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.pairing.sessions.post>[0]
          options?: Parameters<typeof client.v1.private.pairing.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePairingSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdAlertsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/alerts', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdAlertsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdAlertsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdDashboardsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/dashboards', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdDashboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdDashboardsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdDashboardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .dashboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdDashboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdDashboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdDashboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdDatasetsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/datasets', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdDatasetsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdDatasetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdDatasetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdDatasetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdExperimentsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/experiments', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdExperimentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdExperimentsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdExperimentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdExperiments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdExperimentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdExperiments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdExperimentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdOptimizationsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/optimizations', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdOptimizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdOptimizationsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdOptimizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .optimizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdOptimizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdOptimizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdOptimizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdOptimizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsProjectIdPromptsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/prompts', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdPromptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdPromptsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdPromptsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .prompts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdPrompts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdPromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdPromptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdPrompts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdPromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdPromptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsQueryKey(
  options?: Parameters<typeof client.v1.private.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects', keyArgs] as const
}

export function getV1PrivateProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsQueryKey>
  >({
    queryKey: getV1PrivateProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateProjectsMutationKey() {
  return ['v1', '/v1/private/projects', 'POST'] as const
}

export function getPostV1PrivateProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.projects.post>[0]
      options?: Parameters<typeof client.v1.private.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.projects.post>[0]
          options?: Parameters<typeof client.v1.private.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsIdQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{id}', params] as const
}

export function getV1PrivateProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsIdQueryKey>
  >({
    queryKey: getV1PrivateProjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateProjectsIdMutationKey() {
  return ['v1', '/v1/private/projects/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateProjectsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1PrivateProjectsIdMutationKey() {
  return ['v1', '/v1/private/projects/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateProjectsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PrivateProjectsDeleteMutationKey() {
  return ['v1', '/v1/private/projects/delete', 'POST'] as const
}

export function getPostV1PrivateProjectsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.projects.delete.post>[0]
      options?: Parameters<typeof client.v1.private.projects.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.projects.delete.post>[0]
          options?: Parameters<typeof client.v1.private.projects.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateProjectsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsFeedbackScoresNamesQueryKey(
  options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/feedback-scores/names', keyArgs] as const
}

export function getV1PrivateProjectsFeedbackScoresNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsFeedbackScoresNamesQueryKey>
  >({
    queryKey: getV1PrivateProjectsFeedbackScoresNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.projects['feedback-scores'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateProjectsIdTokenUsageNamesQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{id}/token-usage/names', params] as const
}

export function getV1PrivateProjectsIdTokenUsageNamesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsIdTokenUsageNamesQueryKey>
  >({
    queryKey: getV1PrivateProjectsIdTokenUsageNamesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        ['token-usage'].names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsIdTokenUsageNames<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsIdTokenUsageNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsIdTokenUsageNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsIdTokenUsageNames<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsIdTokenUsageNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsIdTokenUsageNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateProjectsIdKpiCardsMutationKey() {
  return ['v1', '/v1/private/projects/{id}/kpi-cards', 'POST'] as const
}

export function getPostV1PrivateProjectsIdKpiCardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsIdKpiCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        ['kpi-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsIdKpiCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']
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
  const mutationDefaults = getPostV1PrivateProjectsIdKpiCardsMutationOptions<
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

export function getPostV1PrivateProjectsIdMetricsMutationKey() {
  return ['v1', '/v1/private/projects/{id}/metrics', 'POST'] as const
}

export function getPostV1PrivateProjectsIdMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsIdMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects(params).metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateProjectsIdMetricsMutationOptions<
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

export function getV1PrivateProjectsStatsQueryKey(
  options?: Parameters<typeof client.v1.private.projects.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/stats', keyArgs] as const
}

export function getV1PrivateProjectsStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.projects.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsStatsQueryKey>
  >({
    queryKey: getV1PrivateProjectsStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.projects.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.projects.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateProjectsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.projects.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateProjectsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateProjectsRetrieveMutationKey() {
  return ['v1', '/v1/private/projects/retrieve', 'POST'] as const
}

export function getPostV1PrivateProjectsRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.projects.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.projects.retrieve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.projects.retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.projects.retrieve.post>[0]
          options?: Parameters<typeof client.v1.private.projects.retrieve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateProjectsRetrieveMutationOptions<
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

export function getV1PrivatePromptsQueryKey(
  options?: Parameters<typeof client.v1.private.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts', keyArgs] as const
}

export function getV1PrivatePromptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.prompts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.prompts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsQueryKey>
  >({
    queryKey: getV1PrivatePromptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.prompts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePrompts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.prompts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivatePromptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivatePrompts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.prompts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivatePromptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivatePromptsMutationKey() {
  return ['v1', '/v1/private/prompts', 'POST'] as const
}

export function getPostV1PrivatePromptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.prompts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.prompts.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePrompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.prompts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.prompts.post>[0]
          options?: Parameters<typeof client.v1.private.prompts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePromptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivatePromptsVersionsMutationKey() {
  return ['v1', '/v1/private/prompts/versions', 'POST'] as const
}

export function getPostV1PrivatePromptsVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.prompts.versions.post>[0]
          options?: Parameters<typeof client.v1.private.prompts.versions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePromptsVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivatePromptsVersionsMutationKey() {
  return ['v1', '/v1/private/prompts/versions', 'PATCH'] as const
}

export function getPatchV1PrivatePromptsVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.patch>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivatePromptsVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.versions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivatePromptsVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.prompts.versions.patch>[0]
          options?: Parameters<typeof client.v1.private.prompts.versions.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivatePromptsVersionsMutationOptions<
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

export function getV1PrivatePromptsIdQueryKey(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts/{id}', params, keyArgs] as const
}

export function getV1PrivatePromptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsIdQueryKey>
  >({
    queryKey: getV1PrivatePromptsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .prompts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePromptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivatePromptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivatePromptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivatePromptsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivatePromptsIdMutationKey() {
  return ['v1', '/v1/private/prompts/{id}', 'PUT'] as const
}

export function getPutV1PrivatePromptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.prompts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivatePromptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivatePromptsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PrivatePromptsIdMutationKey() {
  return ['v1', '/v1/private/prompts/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivatePromptsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.prompts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivatePromptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivatePromptsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PrivatePromptsDeleteMutationKey() {
  return ['v1', '/v1/private/prompts/delete', 'POST'] as const
}

export function getPostV1PrivatePromptsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.prompts.delete.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.prompts.delete.post>[0]
          options?: Parameters<typeof client.v1.private.prompts.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePromptsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivatePromptsByCommitCommitQueryKey(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
) {
  return ['v1', '/v1/private/prompts/by-commit/{commit}', params] as const
}

export function getV1PrivatePromptsByCommitCommitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsByCommitCommitQueryKey>
  >({
    queryKey: getV1PrivatePromptsByCommitCommitQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.prompts['by-commit'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePromptsByCommitCommit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsByCommitCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivatePromptsByCommitCommitQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivatePromptsByCommitCommit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsByCommitCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivatePromptsByCommitCommitQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivatePromptsVersionsVersionIdQueryKey(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
) {
  return ['v1', '/v1/private/prompts/versions/{versionId}', params] as const
}

export function getV1PrivatePromptsVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts.versions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsVersionsVersionIdQueryKey>
  >({
    queryKey: getV1PrivatePromptsVersionsVersionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.prompts
        .versions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePromptsVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivatePromptsVersionsVersionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivatePromptsVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivatePromptsVersionsVersionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryKey(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>[0],
) {
  return [
    'v1',
    '/v1/private/prompts/{promptId}/versions/by-number/{versionNumber}',
    params,
    params2,
  ] as const
}

export function getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryKey>
  >({
    queryKey: getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .prompts(params)
        .versions['by-number'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePromptsPromptIdVersionsByNumberVersionNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.prompts>['versions']['by-number']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivatePromptsPromptIdVersionsByNumberVersionNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.prompts>['versions']['by-number']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivatePromptsPromptIdVersionsByNumberVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivatePromptsIdVersionsQueryKey(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts/{id}/versions', params, keyArgs] as const
}

export function getV1PrivatePromptsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivatePromptsIdVersionsQueryKey>
  >({
    queryKey: getV1PrivatePromptsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .prompts(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivatePromptsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivatePromptsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivatePromptsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivatePromptsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivatePromptsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivatePromptsRetrieveByCommitsMutationKey() {
  return ['v1', '/v1/private/prompts/retrieve-by-commits', 'POST'] as const
}

export function getPostV1PrivatePromptsRetrieveByCommitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[0]
      options?: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsRetrieveByCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts['retrieve-by-commits'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsRetrieveByCommits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[0]
          options?: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePromptsRetrieveByCommitsMutationOptions<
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

export function getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreMutationKey() {
  return ['v1', '/v1/private/prompts/{promptId}/versions/{versionId}/restore', 'POST'] as const
}

export function getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .prompts(params)
        .versions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsPromptIdVersionsVersionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.prompts>['versions']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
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
  const mutationDefaults = getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreMutationOptions<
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

export function getPostV1PrivatePromptsVersionsRetrieveMutationKey() {
  return ['v1', '/v1/private/prompts/versions/retrieve', 'POST'] as const
}

export function getPostV1PrivatePromptsVersionsRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsVersionsRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.versions.retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsVersionsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[0]
          options?: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivatePromptsVersionsRetrieveMutationOptions<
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

export function getPostV1PrivatePromptsVersionsRetrieveByIdsMutationKey() {
  return ['v1', '/v1/private/prompts/versions/retrieve-by-ids', 'POST'] as const
}

export function getPostV1PrivatePromptsVersionsRetrieveByIdsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>[0]
      options?: Parameters<
        (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivatePromptsVersionsRetrieveByIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts.versions['retrieve-by-ids'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivatePromptsVersionsRetrieveByIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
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
  const mutationDefaults = getPostV1PrivatePromptsVersionsRetrieveByIdsMutationOptions<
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

export function getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsMutationKey() {
  return ['v1', '/v1/private/prompts/versions/{versionId}/environments', 'PATCH'] as const
}

export function getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.prompts.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.prompts
        .versions(params)
        .environments.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivatePromptsVersionsVersionIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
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
  const mutationDefaults = getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsMutationOptions<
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

export function getV1PrivateProjectsProjectIdActivitiesQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/activities', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdActivitiesQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateReportFailuresQueryKey(
  options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/report-failures', keyArgs] as const
}

export function getV1PrivateReportFailuresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateReportFailuresQueryKey>
  >({
    queryKey: getV1PrivateReportFailuresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['report-failures'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateReportFailures<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateReportFailuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PrivateReportFailuresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateReportFailures<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateReportFailuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PrivateReportFailuresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateReportFailuresMutationKey() {
  return ['v1', '/v1/private/report-failures', 'POST'] as const
}

export function getPostV1PrivateReportFailuresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['report-failures']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['report-failures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateReportFailuresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['report-failures'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateReportFailures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['report-failures']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['report-failures']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateReportFailuresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateProjectsProjectIdReportsReportIdCompleteMutationKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/{reportId}/complete', 'POST'] as const
}

export function getPostV1PrivateProjectsProjectIdReportsReportIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.projects>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsProjectIdReportsReportIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .reports(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsProjectIdReportsReportIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.projects>['reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.private.projects>['reports']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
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
  const mutationDefaults = getPostV1PrivateProjectsProjectIdReportsReportIdCompleteMutationOptions<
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

export function getPostV1PrivateProjectsProjectIdReportsGenerateMutationKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/generate', 'POST'] as const
}

export function getPostV1PrivateProjectsProjectIdReportsGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateProjectsProjectIdReportsGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .reports.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateProjectsProjectIdReportsGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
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
  const mutationDefaults = getPostV1PrivateProjectsProjectIdReportsGenerateMutationOptions<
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

export function getV1PrivateProjectsProjectIdReportsPreferencesQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{projectId}/reports/preferences', params] as const
}

export function getV1PrivateProjectsProjectIdReportsPreferencesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdReportsPreferencesQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdReportsPreferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .reports.preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdReportsPreferences<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdReportsPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdReportsPreferencesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdReportsPreferences<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdReportsPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdReportsPreferencesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateProjectsProjectIdReportsPreferencesMutationKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/preferences', 'PUT'] as const
}

export function getPutV1PrivateProjectsProjectIdReportsPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateProjectsProjectIdReportsPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .reports.preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateProjectsProjectIdReportsPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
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
  const mutationDefaults = getPutV1PrivateProjectsProjectIdReportsPreferencesMutationOptions<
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

export function getV1PrivateProjectsProjectIdReportsQueryKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/reports', params, keyArgs] as const
}

export function getV1PrivateProjectsProjectIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateProjectsProjectIdReportsQueryKey>
  >({
    queryKey: getV1PrivateProjectsProjectIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .projects(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateProjectsProjectIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateProjectsProjectIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateProjectsProjectIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateProjectsProjectIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateProjectsProjectIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateRetentionRulesQueryKey(
  options?: Parameters<typeof client.v1.private.retention.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/retention/rules', keyArgs] as const
}

export function getV1PrivateRetentionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.retention.rules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateRetentionRulesQueryKey>
  >({
    queryKey: getV1PrivateRetentionRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.retention.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateRetentionRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateRetentionRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.retention.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateRetentionRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateRetentionRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateRetentionRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.retention.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateRetentionRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateRetentionRulesMutationKey() {
  return ['v1', '/v1/private/retention/rules', 'POST'] as const
}

export function getPostV1PrivateRetentionRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.retention.rules.post>[0]
      options?: Parameters<typeof client.v1.private.retention.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateRetentionRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.retention.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateRetentionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.retention.rules.post>[0]
          options?: Parameters<typeof client.v1.private.retention.rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateRetentionRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateRetentionRulesRuleIdQueryKey(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
) {
  return ['v1', '/v1/private/retention/rules/{ruleId}', params] as const
}

export function getV1PrivateRetentionRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateRetentionRulesRuleIdQueryKey>
  >({
    queryKey: getV1PrivateRetentionRulesRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.retention
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateRetentionRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateRetentionRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateRetentionRulesRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateRetentionRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateRetentionRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateRetentionRulesRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateRetentionRulesRuleIdMutationKey() {
  return ['v1', '/v1/private/retention/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteV1PrivateRetentionRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.retention.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateRetentionRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.retention.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateRetentionRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateRetentionRulesRuleIdMutationOptions<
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

export function getV1PrivateTogglesQueryKey() {
  return ['v1', '/v1/private/toggles'] as const
}

export function getV1PrivateTogglesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.toggles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.toggles.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.toggles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTogglesQueryKey>
  >({
    queryKey: getV1PrivateTogglesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.toggles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateToggles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.toggles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.toggles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTogglesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.toggles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTogglesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateToggles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.toggles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.toggles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTogglesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.toggles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTogglesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateSpansIdCommentsMutationKey() {
  return ['v1', '/v1/private/spans/{id}/comments', 'POST'] as const
}

export function getPostV1PrivateSpansIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpansIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateSpansIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1PrivateSpansIdFeedbackScoresMutationKey() {
  return ['v1', '/v1/private/spans/{id}/feedback-scores', 'PUT'] as const
}

export function getPutV1PrivateSpansIdFeedbackScoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateSpansIdFeedbackScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .spans(params)
        ['feedback-scores'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateSpansIdFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']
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
  const mutationDefaults = getPutV1PrivateSpansIdFeedbackScoresMutationOptions<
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

export function getPostV1PrivateSpansBatchMutationKey() {
  return ['v1', '/v1/private/spans/batch', 'POST'] as const
}

export function getPostV1PrivateSpansBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.spans.batch.post>[0]
      options?: Parameters<typeof client.v1.private.spans.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpansBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.spans.batch.post>[0]
          options?: Parameters<typeof client.v1.private.spans.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateSpansBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivateSpansBatchMutationKey() {
  return ['v1', '/v1/private/spans/batch', 'PATCH'] as const
}

export function getPatchV1PrivateSpansBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.spans.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.spans.batch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateSpansBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.batch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateSpansBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.spans.batch.patch>[0]
          options?: Parameters<typeof client.v1.private.spans.batch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateSpansBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateSpansQueryKey(
  options?: Parameters<typeof client.v1.private.spans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans', keyArgs] as const
}

export function getV1PrivateSpansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.spans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansQueryKey>
  >({
    queryKey: getV1PrivateSpansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.spans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpans<
  TData = Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateSpansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpans<
  TData = Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateSpansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateSpansMutationKey() {
  return ['v1', '/v1/private/spans', 'POST'] as const
}

export function getPostV1PrivateSpansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.spans.post>[0]
      options?: Parameters<typeof client.v1.private.spans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.spans.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.spans.post>[0]
          options?: Parameters<typeof client.v1.private.spans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateSpansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateSpansIdQueryKey(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/{id}', params, keyArgs] as const
}

export function getV1PrivateSpansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansIdQueryKey>
  >({
    queryKey: getV1PrivateSpansIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .spans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateSpansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateSpansIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1PrivateSpansIdMutationKey() {
  return ['v1', '/v1/private/spans/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateSpansIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateSpansIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateSpansIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivateSpansIdMutationKey() {
  return ['v1', '/v1/private/spans/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateSpansIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateSpansIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateSpansIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateSpansCommentsDeleteMutationKey() {
  return ['v1', '/v1/private/spans/comments/delete', 'POST'] as const
}

export function getPostV1PrivateSpansCommentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.spans.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.spans.comments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansCommentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.comments.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpansCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.spans.comments.delete.post>[0]
          options?: Parameters<typeof client.v1.private.spans.comments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateSpansCommentsDeleteMutationOptions<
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

export function getPostV1PrivateSpansIdFeedbackScoresDeleteMutationKey() {
  return ['v1', '/v1/private/spans/{id}/feedback-scores/delete', 'POST'] as const
}

export function getPostV1PrivateSpansIdFeedbackScoresDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansIdFeedbackScoresDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .spans(params)
        ['feedback-scores'].delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpansIdFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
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
  const mutationDefaults = getPostV1PrivateSpansIdFeedbackScoresDeleteMutationOptions<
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

export function getV1PrivateSpansFeedbackScoresNamesQueryKey(
  options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/feedback-scores/names', keyArgs] as const
}

export function getV1PrivateSpansFeedbackScoresNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansFeedbackScoresNamesQueryKey>
  >({
    queryKey: getV1PrivateSpansFeedbackScoresNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.spans['feedback-scores'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpansFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateSpansFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpansFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateSpansFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateSpansSpanIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.v1.private.spans>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.spans>['comments']>[0],
) {
  return ['v1', '/v1/private/spans/{spanId}/comments/{commentId}', params, params2] as const
}

export function getV1PrivateSpansSpanIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.spans>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansSpanIdCommentsCommentIdQueryKey>
  >({
    queryKey: getV1PrivateSpansSpanIdCommentsCommentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .spans(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpansSpanIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.spans>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansSpanIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateSpansSpanIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpansSpanIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.spans>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansSpanIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateSpansSpanIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateSpansStatsQueryKey(
  options?: Parameters<typeof client.v1.private.spans.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/stats', keyArgs] as const
}

export function getV1PrivateSpansStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.spans.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansStatsQueryKey>
  >({
    queryKey: getV1PrivateSpansStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.spans.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpansStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateSpansStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpansStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateSpansStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivateSpansFeedbackScoresMutationKey() {
  return ['v1', '/v1/private/spans/feedback-scores', 'PUT'] as const
}

export function getPutV1PrivateSpansFeedbackScoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateSpansFeedbackScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans['feedback-scores'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateSpansFeedbackScores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[0]
          options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateSpansFeedbackScoresMutationOptions<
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

export function getPostV1PrivateSpansSearchMutationKey() {
  return ['v1', '/v1/private/spans/search', 'POST'] as const
}

export function getPostV1PrivateSpansSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.spans.search.post>[0]
      options?: Parameters<typeof client.v1.private.spans.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateSpansSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateSpansSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.spans.search.post>[0]
          options?: Parameters<typeof client.v1.private.spans.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateSpansSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateSpansExistsQueryKey(
  options?: Parameters<typeof client.v1.private.spans.exists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/exists', keyArgs] as const
}

export function getV1PrivateSpansExistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.spans.exists.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateSpansExistsQueryKey>
  >({
    queryKey: getV1PrivateSpansExistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.spans.exists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateSpansExists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.exists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateSpansExistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateSpansExists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateSpansExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.spans.exists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateSpansExistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1PrivateSpansCommentsCommentIdMutationKey() {
  return ['v1', '/v1/private/spans/comments/{commentId}', 'PATCH'] as const
}

export function getPatchV1PrivateSpansCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.spans.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateSpansCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.spans.comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateSpansCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.spans.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateSpansCommentsCommentIdMutationOptions<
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

export function getV1PrivateTopicsQueryKey(
  options: Parameters<typeof client.v1.private.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/topics', keyArgs] as const
}

export function getV1PrivateTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.topics.get>>['error'], null>,
>(options: Parameters<typeof client.v1.private.topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTopicsQueryKey>
  >({
    queryKey: getV1PrivateTopicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.topics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTopics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.topics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PrivateTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTopics<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.topics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.private.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PrivateTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateTracesThreadsIdCommentsMutationKey() {
  return ['v1', '/v1/private/traces/threads/{id}/comments', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces.threads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces
        .threads(params)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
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
  const mutationDefaults = getPostV1PrivateTracesThreadsIdCommentsMutationOptions<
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

export function getPostV1PrivateTracesIdCommentsMutationKey() {
  return ['v1', '/v1/private/traces/{id}/comments', 'POST'] as const
}

export function getPostV1PrivateTracesIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1PrivateTracesIdFeedbackScoresMutationKey() {
  return ['v1', '/v1/private/traces/{id}/feedback-scores', 'PUT'] as const
}

export function getPutV1PrivateTracesIdFeedbackScoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateTracesIdFeedbackScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .traces(params)
        ['feedback-scores'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateTracesIdFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']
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
  const mutationDefaults = getPutV1PrivateTracesIdFeedbackScoresMutationOptions<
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

export function getPostV1PrivateTracesBatchMutationKey() {
  return ['v1', '/v1/private/traces/batch', 'POST'] as const
}

export function getPostV1PrivateTracesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.batch.post>[0]
      options?: Parameters<typeof client.v1.private.traces.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.batch.post>[0]
          options?: Parameters<typeof client.v1.private.traces.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivateTracesBatchMutationKey() {
  return ['v1', '/v1/private/traces/batch', 'PATCH'] as const
}

export function getPatchV1PrivateTracesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.traces.batch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.batch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.batch.patch>[0]
          options?: Parameters<typeof client.v1.private.traces.batch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateTracesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivateTracesThreadsBatchMutationKey() {
  return ['v1', '/v1/private/traces/threads/batch', 'PATCH'] as const
}

export function getPatchV1PrivateTracesThreadsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.batch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesThreadsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.batch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesThreadsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.batch.patch>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.batch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateTracesThreadsBatchMutationOptions<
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

export function getPutV1PrivateTracesThreadsCloseMutationKey() {
  return ['v1', '/v1/private/traces/threads/close', 'PUT'] as const
}

export function getPutV1PrivateTracesThreadsCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.close.put>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.close.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateTracesThreadsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.close.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateTracesThreadsClose<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.close.put>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.close.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateTracesThreadsCloseMutationOptions<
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

export function getV1PrivateTracesQueryKey(
  options?: Parameters<typeof client.v1.private.traces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces', keyArgs] as const
}

export function getV1PrivateTracesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.traces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesQueryKey>
  >({
    queryKey: getV1PrivateTracesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTraces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTracesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTraces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTracesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateTracesMutationKey() {
  return ['v1', '/v1/private/traces', 'POST'] as const
}

export function getPostV1PrivateTracesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.traces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.post>[0]
      options?: Parameters<typeof client.v1.private.traces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.traces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.post>[0]
          options?: Parameters<typeof client.v1.private.traces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateTracesIdQueryKey(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/{id}', params, keyArgs] as const
}

export function getV1PrivateTracesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesIdQueryKey>
  >({
    queryKey: getV1PrivateTracesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .traces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTracesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTracesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1PrivateTracesIdMutationKey() {
  return ['v1', '/v1/private/traces/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateTracesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateTracesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateTracesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1PrivateTracesIdMutationKey() {
  return ['v1', '/v1/private/traces/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateTracesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateTracesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateTracesThreadsCommentsDeleteMutationKey() {
  return ['v1', '/v1/private/traces/threads/comments/delete', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsCommentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsCommentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.comments.delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesThreadsCommentsDeleteMutationOptions<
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

export function getPostV1PrivateTracesThreadsFeedbackScoresDeleteMutationKey() {
  return ['v1', '/v1/private/traces/threads/feedback-scores/delete', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsFeedbackScoresDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsFeedbackScoresDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads['feedback-scores'].delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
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
  const mutationDefaults = getPostV1PrivateTracesThreadsFeedbackScoresDeleteMutationOptions<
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

export function getPostV1PrivateTracesCommentsDeleteMutationKey() {
  return ['v1', '/v1/private/traces/comments/delete', 'POST'] as const
}

export function getPostV1PrivateTracesCommentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.comments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesCommentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.comments.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.comments.delete.post>[0]
          options?: Parameters<typeof client.v1.private.traces.comments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesCommentsDeleteMutationOptions<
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

export function getPostV1PrivateTracesIdFeedbackScoresDeleteMutationKey() {
  return ['v1', '/v1/private/traces/{id}/feedback-scores/delete', 'POST'] as const
}

export function getPostV1PrivateTracesIdFeedbackScoresDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesIdFeedbackScoresDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .traces(params)
        ['feedback-scores'].delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesIdFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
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
  const mutationDefaults = getPostV1PrivateTracesIdFeedbackScoresDeleteMutationOptions<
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

export function getPostV1PrivateTracesThreadsDeleteMutationKey() {
  return ['v1', '/v1/private/traces/threads/delete', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.delete.post>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesThreadsDeleteMutationOptions<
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

export function getPostV1PrivateTracesDeleteMutationKey() {
  return ['v1', '/v1/private/traces/delete', 'POST'] as const
}

export function getPostV1PrivateTracesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.delete.post>[0]
          options?: Parameters<typeof client.v1.private.traces.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateTracesFeedbackScoresNamesQueryKey(
  options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/feedback-scores/names', keyArgs] as const
}

export function getV1PrivateTracesFeedbackScoresNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesFeedbackScoresNamesQueryKey>
  >({
    queryKey: getV1PrivateTracesFeedbackScoresNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces['feedback-scores'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateTracesFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesFeedbackScoresNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateTracesFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateTracesThreadsFeedbackScoresNamesQueryKey(
  options?: Parameters<
    (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads/feedback-scores/names', keyArgs] as const
}

export function getV1PrivateTracesThreadsFeedbackScoresNamesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesThreadsFeedbackScoresNamesQueryKey>
  >({
    queryKey: getV1PrivateTracesThreadsFeedbackScoresNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.threads['feedback-scores'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesThreadsFeedbackScoresNames<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateTracesThreadsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesThreadsFeedbackScoresNames<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsFeedbackScoresNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateTracesThreadsFeedbackScoresNamesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateTracesStatsQueryKey(
  options?: Parameters<typeof client.v1.private.traces.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/stats', keyArgs] as const
}

export function getV1PrivateTracesStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.traces.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesStatsQueryKey>
  >({
    queryKey: getV1PrivateTracesStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTracesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTracesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']>[0],
) {
  return [
    'v1',
    '/v1/private/traces/threads/{threadId}/comments/{commentId}',
    params,
    params2,
  ] as const
}

export function getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryKey>
  >({
    queryKey: getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces
        .threads(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesThreadsThreadIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesThreadsThreadIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateTracesThreadsThreadIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateTracesThreadsStatsQueryKey(
  options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads/stats', keyArgs] as const
}

export function getV1PrivateTracesThreadsStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesThreadsStatsQueryKey>
  >({
    queryKey: getV1PrivateTracesThreadsStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.threads.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesThreadsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateTracesThreadsStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesThreadsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateTracesThreadsStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PrivateTracesTraceIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.v1.private.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces>['comments']>[0],
) {
  return ['v1', '/v1/private/traces/{traceId}/comments/{commentId}', params, params2] as const
}

export function getV1PrivateTracesTraceIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesTraceIdCommentsCommentIdQueryKey>
  >({
    queryKey: getV1PrivateTracesTraceIdCommentsCommentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .traces(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesTraceIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesTraceIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateTracesTraceIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesTraceIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesTraceIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateTracesTraceIdCommentsCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateTracesThreadsRetrieveMutationKey() {
  return ['v1', '/v1/private/traces/threads/retrieve', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.retrieve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesThreadsRetrieveMutationOptions<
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

export function getV1PrivateTracesThreadsQueryKey(
  options?: Parameters<typeof client.v1.private.traces.threads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads', keyArgs] as const
}

export function getV1PrivateTracesThreadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.traces.threads.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesThreadsQueryKey>
  >({
    queryKey: getV1PrivateTracesThreadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.threads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesThreads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.threads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTracesThreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesThreads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.threads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTracesThreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PrivateTracesThreadsOpenMutationKey() {
  return ['v1', '/v1/private/traces/threads/open', 'PUT'] as const
}

export function getPutV1PrivateTracesThreadsOpenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.open.put>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.open.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateTracesThreadsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.open.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateTracesThreadsOpen<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.open.put>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.open.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateTracesThreadsOpenMutationOptions<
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

export function getPutV1PrivateTracesThreadsFeedbackScoresMutationKey() {
  return ['v1', '/v1/private/traces/threads/feedback-scores', 'PUT'] as const
}

export function getPutV1PrivateTracesThreadsFeedbackScoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateTracesThreadsFeedbackScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads['feedback-scores'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateTracesThreadsFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[0]
          options?: Parameters<
            (typeof client.v1.private.traces.threads)['feedback-scores']['put']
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
  const mutationDefaults = getPutV1PrivateTracesThreadsFeedbackScoresMutationOptions<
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

export function getPutV1PrivateTracesFeedbackScoresMutationKey() {
  return ['v1', '/v1/private/traces/feedback-scores', 'PUT'] as const
}

export function getPutV1PrivateTracesFeedbackScoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateTracesFeedbackScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces['feedback-scores'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateTracesFeedbackScores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[0]
          options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateTracesFeedbackScoresMutationOptions<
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

export function getPostV1PrivateTracesThreadsSearchMutationKey() {
  return ['v1', '/v1/private/traces/threads/search', 'POST'] as const
}

export function getPostV1PrivateTracesThreadsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.threads.search.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesThreadsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesThreadsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.threads.search.post>[0]
          options?: Parameters<typeof client.v1.private.traces.threads.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesThreadsSearchMutationOptions<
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

export function getPostV1PrivateTracesSearchMutationKey() {
  return ['v1', '/v1/private/traces/search', 'POST'] as const
}

export function getPostV1PrivateTracesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.traces.search.post>[0]
      options?: Parameters<typeof client.v1.private.traces.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateTracesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateTracesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.traces.search.post>[0]
          options?: Parameters<typeof client.v1.private.traces.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateTracesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateTracesExistsQueryKey(
  options?: Parameters<typeof client.v1.private.traces.exists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/exists', keyArgs] as const
}

export function getV1PrivateTracesExistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.private.traces.exists.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateTracesExistsQueryKey>
  >({
    queryKey: getV1PrivateTracesExistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.traces.exists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateTracesExists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.exists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateTracesExistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateTracesExists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateTracesExistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.traces.exists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateTracesExistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1PrivateTracesThreadsThreadModelIdMutationKey() {
  return ['v1', '/v1/private/traces/threads/{threadModelId}', 'PATCH'] as const
}

export function getPatchV1PrivateTracesThreadsThreadModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces.threads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesThreadsThreadModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesThreadsThreadModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateTracesThreadsThreadModelIdMutationOptions<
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

export function getPatchV1PrivateTracesThreadsCommentsCommentIdMutationKey() {
  return ['v1', '/v1/private/traces/threads/comments/{commentId}', 'PATCH'] as const
}

export function getPatchV1PrivateTracesThreadsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces.threads.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesThreadsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.threads
        .comments(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesThreadsCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces.threads.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.private.traces.threads.comments>['patch']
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
  const mutationDefaults = getPatchV1PrivateTracesThreadsCommentsCommentIdMutationOptions<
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

export function getPatchV1PrivateTracesCommentsCommentIdMutationKey() {
  return ['v1', '/v1/private/traces/comments/{commentId}', 'PATCH'] as const
}

export function getPatchV1PrivateTracesCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.traces.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateTracesCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.traces.comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateTracesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.traces.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateTracesCommentsCommentIdMutationOptions<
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

export function getPostV1PrivateViewsMutationKey() {
  return ['v1', '/v1/private/views', 'POST'] as const
}

export function getPostV1PrivateViewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.views.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.private.views.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.views.post>[0]
      options?: Parameters<typeof client.v1.private.views.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateViews<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.views.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.private.views.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.views.post>[0]
          options?: Parameters<typeof client.v1.private.views.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateViewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateViewsIdVersionsQueryKey(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/views/{id}/versions', params, keyArgs] as const
}

export function getV1PrivateViewsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateViewsIdVersionsQueryKey>
  >({
    queryKey: getV1PrivateViewsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .views(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateViewsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateViewsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateViewsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateViewsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateViewsIdVersionsMutationKey() {
  return ['v1', '/v1/private/views/{id}/versions', 'POST'] as const
}

export function getPostV1PrivateViewsIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateViewsIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.views(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateViewsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateViewsIdVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getV1PrivateViewsIdQueryKey(params: Parameters<typeof client.v1.private.views>[0]) {
  return ['v1', '/v1/private/views/{id}', params] as const
}

export function getV1PrivateViewsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.views>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateViewsIdQueryKey>
  >({
    queryKey: getV1PrivateViewsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .views(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateViewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateViewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateViewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.private.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateViewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1PrivateViewsIdMutationKey() {
  return ['v1', '/v1/private/views/{id}', 'DELETE'] as const
}

export function getDeleteV1PrivateViewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateViewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.views(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateViewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1PrivateViewsIdMutationKey() {
  return ['v1', '/v1/private/views/{id}', 'PATCH'] as const
}

export function getPatchV1PrivateViewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PrivateViewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.views(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1PrivateViewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateViewsIdVersionsVersionQueryKey(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
) {
  return ['v1', '/v1/private/views/{id}/versions/{version}', params, params2] as const
}

export function getV1PrivateViewsIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateViewsIdVersionsVersionQueryKey>
  >({
    queryKey: getV1PrivateViewsIdVersionsVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private
        .views(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateViewsIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateViewsIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateViewsIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateViewsIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateViewsIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1PrivateViewsIdVersionsVersionMutationKey() {
  return ['v1', '/v1/private/views/{id}/versions/{version}', 'DELETE'] as const
}

export function getDeleteV1PrivateViewsIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateViewsIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private
        .views(params)
        .versions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateViewsIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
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
  const mutationDefaults = getDeleteV1PrivateViewsIdVersionsVersionMutationOptions<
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

export function getPutV1PrivateViewsIdCurrentMutationKey() {
  return ['v1', '/v1/private/views/{id}/current', 'PUT'] as const
}

export function getPutV1PrivateViewsIdCurrentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.private.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateViewsIdCurrentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.views(params).current.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateViewsIdCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateViewsIdCurrentMutationOptions<TError, TOnMutateResult>(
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

export function getV1PrivateWelcomeWizardQueryKey() {
  return ['v1', '/v1/private/welcome-wizard'] as const
}

export function getV1PrivateWelcomeWizardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['welcome-wizard']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateWelcomeWizardQueryKey>
  >({
    queryKey: getV1PrivateWelcomeWizardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['welcome-wizard'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateWelcomeWizard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWelcomeWizardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['welcome-wizard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PrivateWelcomeWizardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PrivateWelcomeWizard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWelcomeWizardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['welcome-wizard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PrivateWelcomeWizardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1PrivateWelcomeWizardMutationKey() {
  return ['v1', '/v1/private/welcome-wizard', 'POST'] as const
}

export function getPostV1PrivateWelcomeWizardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWelcomeWizardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private['welcome-wizard'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWelcomeWizard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[0]
          options?: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWelcomeWizardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrivateWorkspacePermissionsQueryKey() {
  return ['v1', '/v1/private/workspace-permissions'] as const
}

export function getV1PrivateWorkspacePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.private)['workspace-permissions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateWorkspacePermissionsQueryKey>
  >({
    queryKey: getV1PrivateWorkspacePermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private['workspace-permissions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateWorkspacePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWorkspacePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['workspace-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateWorkspacePermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateWorkspacePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWorkspacePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.private)['workspace-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateWorkspacePermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrivateWorkspacesCostsSummariesMutationKey() {
  return ['v1', '/v1/private/workspaces/costs/summaries', 'POST'] as const
}

export function getPostV1PrivateWorkspacesCostsSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesCostsSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.costs.summaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesCostsSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[0]
          options?: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWorkspacesCostsSummariesMutationOptions<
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

export function getV1PrivateWorkspacesConfigurationsQueryKey() {
  return ['v1', '/v1/private/workspaces/configurations'] as const
}

export function getV1PrivateWorkspacesConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.private.workspaces.configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrivateWorkspacesConfigurationsQueryKey>
  >({
    queryKey: getV1PrivateWorkspacesConfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.private.workspaces.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrivateWorkspacesConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWorkspacesConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.workspaces.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrivateWorkspacesConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrivateWorkspacesConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrivateWorkspacesConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.private.workspaces.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrivateWorkspacesConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1PrivateWorkspacesConfigurationsMutationKey() {
  return ['v1', '/v1/private/workspaces/configurations', 'PUT'] as const
}

export function getPutV1PrivateWorkspacesConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.configurations.put>[0]
      options?: Parameters<typeof client.v1.private.workspaces.configurations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PrivateWorkspacesConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.configurations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.configurations.put>[0]
          options?: Parameters<typeof client.v1.private.workspaces.configurations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PrivateWorkspacesConfigurationsMutationOptions<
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

export function getDeleteV1PrivateWorkspacesConfigurationsMutationKey() {
  return ['v1', '/v1/private/workspaces/configurations', 'DELETE'] as const
}

export function getDeleteV1PrivateWorkspacesConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[0]
      options?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PrivateWorkspacesConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.configurations.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[0]
          options?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PrivateWorkspacesConfigurationsMutationOptions<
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

export function getPostV1PrivateWorkspacesCostsMutationKey() {
  return ['v1', '/v1/private/workspaces/costs', 'POST'] as const
}

export function getPostV1PrivateWorkspacesCostsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.costs.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.costs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesCostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.costs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesCosts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.costs.post>[0]
          options?: Parameters<typeof client.v1.private.workspaces.costs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWorkspacesCostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrivateWorkspacesMetricsMutationKey() {
  return ['v1', '/v1/private/workspaces/metrics', 'POST'] as const
}

export function getPostV1PrivateWorkspacesMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.metrics.post>[0]
          options?: Parameters<typeof client.v1.private.workspaces.metrics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWorkspacesMetricsMutationOptions<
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

export function getPostV1PrivateWorkspacesMetricsSpansMutationKey() {
  return ['v1', '/v1/private/workspaces/metrics/spans', 'POST'] as const
}

export function getPostV1PrivateWorkspacesMetricsSpansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesMetricsSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.metrics.spans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesMetricsSpans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[0]
          options?: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWorkspacesMetricsSpansMutationOptions<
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

export function getPostV1PrivateWorkspacesTokenUsageNamesMutationKey() {
  return ['v1', '/v1/private/workspaces/token-usage/names', 'POST'] as const
}

export function getPostV1PrivateWorkspacesTokenUsageNamesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[0]
      options?: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesTokenUsageNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces['token-usage'].names.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesTokenUsageNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[0]
          options?: Parameters<
            (typeof client.v1.private.workspaces)['token-usage']['names']['post']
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
  const mutationDefaults = getPostV1PrivateWorkspacesTokenUsageNamesMutationOptions<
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

export function getPostV1PrivateWorkspacesMetricsSummariesMutationKey() {
  return ['v1', '/v1/private/workspaces/metrics/summaries', 'POST'] as const
}

export function getPostV1PrivateWorkspacesMetricsSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrivateWorkspacesMetricsSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.private.workspaces.metrics.summaries.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrivateWorkspacesMetricsSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[0]
          options?: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrivateWorkspacesMetricsSummariesMutationOptions<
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

export function getV1SessionRedirectDatasetsQueryKey(
  options: Parameters<typeof client.v1.session.redirect.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/datasets', keyArgs] as const
}

export function getV1SessionRedirectDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.session.redirect.datasets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SessionRedirectDatasetsQueryKey>
  >({
    queryKey: getV1SessionRedirectDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.session.redirect.datasets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SessionRedirectDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1SessionRedirectDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SessionRedirectDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1SessionRedirectDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SessionRedirectExperimentsQueryKey(
  options: Parameters<typeof client.v1.session.redirect.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/experiments', keyArgs] as const
}

export function getV1SessionRedirectExperimentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.session.redirect.experiments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SessionRedirectExperimentsQueryKey>
  >({
    queryKey: getV1SessionRedirectExperimentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.session.redirect.experiments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SessionRedirectExperiments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.experiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SessionRedirectExperimentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SessionRedirectExperiments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.experiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SessionRedirectExperimentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1SessionRedirectOptimizationsQueryKey(
  options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/optimizations', keyArgs] as const
}

export function getV1SessionRedirectOptimizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SessionRedirectOptimizationsQueryKey>
  >({
    queryKey: getV1SessionRedirectOptimizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.session.redirect.optimizations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SessionRedirectOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1SessionRedirectOptimizationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1SessionRedirectOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1SessionRedirectOptimizationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1SessionRedirectProjectsQueryKey(
  options: Parameters<typeof client.v1.session.redirect.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/projects', keyArgs] as const
}

export function getV1SessionRedirectProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.session.redirect.projects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SessionRedirectProjectsQueryKey>
  >({
    queryKey: getV1SessionRedirectProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.session.redirect.projects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SessionRedirectProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1SessionRedirectProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SessionRedirectProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SessionRedirectProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.session.redirect.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1SessionRedirectProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIsAlivePingQueryKey() {
  return ['is-alive', '/is-alive/ping'] as const
}

export function getIsAlivePingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['is-alive']['ping']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIsAlivePingQueryKey>
  >({
    queryKey: getIsAlivePingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['is-alive'].ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIsAlivePing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsAlivePingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['is-alive']['ping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIsAlivePingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIsAlivePing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsAlivePingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['is-alive']['ping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIsAlivePingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIsAliveVerQueryKey() {
  return ['is-alive', '/is-alive/ver'] as const
}

export function getIsAliveVerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['is-alive']['ver']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIsAliveVerQueryKey>
  >({
    queryKey: getIsAliveVerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['is-alive'].ver.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIsAliveVer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsAliveVerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['is-alive']['ver']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIsAliveVerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIsAliveVer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIsAliveVerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['is-alive']['ver']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIsAliveVerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
