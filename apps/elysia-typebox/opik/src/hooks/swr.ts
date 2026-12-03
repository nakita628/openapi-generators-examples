import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetOauthAuthorizeKey(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function useGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthAuthorizeKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function usePostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.authorize.post>[0]
        options?: Parameters<typeof client.oauth.authorize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauthAuthorizeContextKey(
  options: Parameters<typeof client.oauth.authorize.context.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize/context', keyArgs] as const
}

export function useGetOauthAuthorizeContext<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.context.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAuthorizeContext<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.context.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.oauth.authorize.context.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWellKnownOauthAuthorizationServerKey() {
  return ['.well-known', '/.well-known/oauth-authorization-server'] as const
}

export function useGetWellKnownOauthAuthorizationServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['oauth-authorization-server']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownOauthAuthorizationServerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['.well-known']['oauth-authorization-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWellKnownOauthAuthorizationServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['.well-known']['oauth-authorization-server']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWellKnownOauthAuthorizationServerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['.well-known']['oauth-authorization-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['.well-known']['oauth-authorization-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthRegisterKey() {
  return ['oauth', '/oauth/register', 'POST'] as const
}

export function usePostOauthRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.register.post>[0]
      options?: Parameters<typeof client.oauth.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.register.post>[0]
        options?: Parameters<typeof client.oauth.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.register.post>[0]
            options?: Parameters<typeof client.oauth.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthRevokeKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.revoke.post>[0]
        options?: Parameters<typeof client.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.post>[0]
        options?: Parameters<typeof client.oauth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOpikAuthOauthKey() {
  return ['opik', '/opik/auth-oauth', 'POST'] as const
}

export function usePostOpikAuthOauth<
  TError = Exclude<Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.opik)['auth-oauth']['post']>[0]
      options?: Parameters<(typeof client.opik)['auth-oauth']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOpikAuthOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.opik)['auth-oauth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.opik)['auth-oauth']['post']>[0]
        options?: Parameters<(typeof client.opik)['auth-oauth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.opik)['auth-oauth']['post']>[0]
            options?: Parameters<(typeof client.opik)['auth-oauth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.opik['auth-oauth'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalAgentInsightsEnrollmentKey() {
  return ['v1', '/v1/internal/agent-insights/enrollment', 'POST'] as const
}

export function usePostV1InternalAgentInsightsEnrollment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalAgentInsightsEnrollmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[0]
        options?: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.internal)['agent-insights']['enrollment']['post']>[0]
            options?: Parameters<
              (typeof client.v1.internal)['agent-insights']['enrollment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal['agent-insights'].enrollment.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalAnalyticsQueriesProjectsProjectIdKey() {
  return ['v1', '/v1/internal/analytics-queries/projects/{projectId}', 'POST'] as const
}

export function usePostV1InternalAnalyticsQueriesProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['analytics-queries']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalAnalyticsQueriesProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.internal)['analytics-queries']['projects']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal['analytics-queries']
          .projects(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalAnalyticsQueriesKey() {
  return ['v1', '/v1/internal/analytics-queries', 'POST'] as const
}

export function usePostV1InternalAnalyticsQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalAnalyticsQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal)['analytics-queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[0]
        options?: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[0]
            options?: Parameters<(typeof client.v1.internal)['analytics-queries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal['analytics-queries'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalDashboardSavedQueriesKey() {
  return ['v1', '/v1/internal/dashboard-saved-queries', 'POST'] as const
}

export function usePostV1InternalDashboardSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalDashboardSavedQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[0]
        options?: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[0]
            options?: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal['dashboard-saved-queries'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InternalDashboardSavedQueriesIdKey(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
) {
  return ['v1', '/v1/internal/dashboard-saved-queries/{id}', params] as const
}

export function useGetV1InternalDashboardSavedQueriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalDashboardSavedQueriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal['dashboard-saved-queries'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalDashboardSavedQueriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.internal)['dashboard-saved-queries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalDashboardSavedQueriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.internal)['dashboard-saved-queries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal['dashboard-saved-queries'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1InternalTopicsProjectsProjectIdResetKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/reset', 'POST'] as const
}

export function usePostV1InternalTopicsProjectsProjectIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalTopicsProjectsProjectIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal.topics
          .projects(params)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalTopicsResetKey() {
  return ['v1', '/v1/internal/topics/reset', 'POST'] as const
}

export function usePostV1InternalTopicsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.internal.topics.reset.post>[0]
      options: Parameters<typeof client.v1.internal.topics.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalTopicsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.internal.topics.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.internal.topics.reset.post>[0]
        options: Parameters<typeof client.v1.internal.topics.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.internal.topics.reset.post>[0]
            options: Parameters<typeof client.v1.internal.topics.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal.topics.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalTopicsProjectsProjectIdRunKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/run', 'POST'] as const
}

export function usePostV1InternalTopicsProjectsProjectIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalTopicsProjectsProjectIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['run']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal.topics
          .projects(params)
          .run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalTopicsProjectsProjectIdNightKey() {
  return ['v1', '/v1/internal/topics/projects/{projectId}/night', 'POST'] as const
}

export function usePostV1InternalTopicsProjectsProjectIdNight<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.internal.topics.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalTopicsProjectsProjectIdNightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.internal.topics.projects>['night']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v1.internal.topics.projects>['night']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal.topics
          .projects(params)
          .night.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1InternalUsageProjectsKey() {
  return ['v1', '/v1/internal/usage/projects', 'POST'] as const
}

export function usePostV1InternalUsageProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.internal.usage.projects.post>[0]
      options?: Parameters<typeof client.v1.internal.usage.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InternalUsageProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.internal.usage.projects.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.internal.usage.projects.post>[0]
        options?: Parameters<typeof client.v1.internal.usage.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.internal.usage.projects.post>[0]
            options?: Parameters<typeof client.v1.internal.usage.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.internal.usage.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InternalUsageBiDatasetsKey() {
  return ['v1', '/v1/internal/usage/bi-datasets'] as const
}

export function useGetV1InternalUsageBiDatasets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-datasets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiDatasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-datasets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageBiDatasets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-datasets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiDatasetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-datasets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageBiExperimentsKey() {
  return ['v1', '/v1/internal/usage/bi-experiments'] as const
}

export function useGetV1InternalUsageBiExperiments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-experiments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiExperimentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-experiments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageBiExperiments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-experiments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiExperimentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-experiments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageBiSpansKey() {
  return ['v1', '/v1/internal/usage/bi-spans'] as const
}

export function useGetV1InternalUsageBiSpans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-spans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiSpansKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-spans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageBiSpans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-spans']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiSpansKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-spans'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageWorkspaceSpanCountsBreakdownKey() {
  return ['v1', '/v1/internal/usage/workspace-span-counts-breakdown'] as const
}

export function useGetV1InternalUsageWorkspaceSpanCountsBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceSpanCountsBreakdownKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-span-counts-breakdown'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageWorkspaceSpanCountsBreakdown<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceSpanCountsBreakdownKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts-breakdown']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-span-counts-breakdown'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageWorkspaceSpanCountsKey() {
  return ['v1', '/v1/internal/usage/workspace-span-counts'] as const
}

export function useGetV1InternalUsageWorkspaceSpanCounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceSpanCountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-span-counts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageWorkspaceSpanCounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceSpanCountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-span-counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-span-counts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageBiTracesKey() {
  return ['v1', '/v1/internal/usage/bi-traces'] as const
}

export function useGetV1InternalUsageBiTraces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-traces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiTracesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-traces'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageBiTraces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['bi-traces']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageBiTracesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['bi-traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.internal.usage['bi-traces'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1InternalUsageWorkspaceTraceCountsKey() {
  return ['v1', '/v1/internal/usage/workspace-trace-counts'] as const
}

export function useGetV1InternalUsageWorkspaceTraceCounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceTraceCountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-trace-counts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InternalUsageWorkspaceTraceCounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InternalUsageWorkspaceTraceCountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.internal.usage)['workspace-trace-counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.internal.usage['workspace-trace-counts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAgentConfigsBlueprintsKey() {
  return ['v1', '/v1/private/agent-configs/blueprints', 'POST'] as const
}

export function usePostV1PrivateAgentConfigsBlueprints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentConfigsBlueprintsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateAgentConfigsBlueprintsKey() {
  return ['v1', '/v1/private/agent-configs/blueprints', 'PATCH'] as const
}

export function usePatchV1PrivateAgentConfigsBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateAgentConfigsBlueprintsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[0]
        options?: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['patch']>[0]
            options?: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/projects/{project_id}/masks/{mask_id}',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['masks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .projects(params)
          .masks(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAgentConfigsBlueprintsEnvironmentsKey() {
  return ['v1', '/v1/private/agent-configs/blueprints/environments', 'POST'] as const
}

export function usePostV1PrivateAgentConfigsBlueprintsEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentConfigsBlueprintsEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['environments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private[
          'agent-configs'
        ].blueprints.environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey(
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

export function useGetV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']
        >['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .environments(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.v1.private)['agent-configs']['blueprints']['environments']
        >['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .environments(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .environments(params)
          .projects(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey() {
  return [
    'v1',
    '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']['environments']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.v1.private)['agent-configs']['blueprints']['environments']
    >['projects']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .environments(params)
          .projects(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsBlueprintIdKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-configs/blueprints/{blueprint_id}', params, keyArgs] as const
}

export function useGetV1PrivateAgentConfigsBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsBlueprintIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs']
          .blueprints(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsBlueprintIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs']
          .blueprints(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameKey(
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

export function useGetV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .projects(params)
          .names(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['projects']>['names']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints
          .projects(params)
          .names(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdKey(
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

export function useGetV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.history
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['history']['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.history
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasKey(
  params: Parameters<(typeof client.v1.private)['agent-configs']['blueprints']>[0],
) {
  return ['v1', '/v1/private/agent-configs/blueprints/{blueprint_id}/deltas', params] as const
}

export function useGetV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs']
          .blueprints(params)
          .deltas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsBlueprintIdDeltasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']>['deltas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs']
          .blueprints(params)
          .deltas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdKey(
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

export function useGetV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.latest
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v1.private)['agent-configs']['blueprints']['latest']['projects']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentConfigsBlueprintsLatestProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints.latest
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAgentConfigsBlueprintsRemoveKeysKey() {
  return ['v1', '/v1/private/agent-configs/blueprints/remove-keys', 'POST'] as const
}

export function usePostV1PrivateAgentConfigsBlueprintsRemoveKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentConfigsBlueprintsRemoveKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private)['agent-configs']['blueprints']['remove-keys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-configs'].blueprints[
          'remove-keys'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAgentInsightsJobsProjectIdKey(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
) {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', params] as const
}

export function useGetV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsJobsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsJobsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAgentInsightsJobsProjectIdKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', 'POST'] as const
}

export function usePostV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentInsightsJobsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateAgentInsightsJobsProjectIdKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}', 'PATCH'] as const
}

export function usePatchV1PrivateAgentInsightsJobsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateAgentInsightsJobsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAgentInsightsJobsProjectIdTriggerKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}/trigger', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentInsightsJobsProjectIdTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['trigger']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateAgentInsightsJobsProjectIdGuidanceKey() {
  return ['v1', '/v1/private/agent-insights/jobs/{projectId}/guidance', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateAgentInsightsJobsProjectIdGuidanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['jobs']>['guidance']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights']
          .jobs(params)
          .guidance.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAgentInsightsIssuesKey(
  options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-insights/issues', keyArgs] as const
}

export function useGetV1PrivateAgentInsightsIssues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsIssuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights'].issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentInsightsIssues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['agent-insights']['issues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsIssuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights'].issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAgentInsightsIssuesKey() {
  return ['v1', '/v1/private/agent-insights/issues', 'POST'] as const
}

export function usePostV1PrivateAgentInsightsIssues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAgentInsightsIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['agent-insights']['issues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['agent-insights']['issues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights'].issues.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAgentInsightsIssuesIssueIdKey(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: Parameters<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/agent-insights/issues/{issue_id}', params, keyArgs] as const
}

export function useGetV1PrivateAgentInsightsIssuesIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsIssuesIssueIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights']
          .issues(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAgentInsightsIssuesIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAgentInsightsIssuesIssueIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['agent-insights']
          .issues(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateAgentInsightsIssuesIssueIdKey() {
  return ['v1', '/v1/private/agent-insights/issues/{issue_id}', 'PATCH'] as const
}

export function usePatchV1PrivateAgentInsightsIssuesIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['agent-insights']['issues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateAgentInsightsIssuesIssueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['agent-insights']['issues']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['agent-insights']
          .issues(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAlertsKey(
  options?: Parameters<typeof client.v1.private.alerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/alerts', keyArgs] as const
}

export function useGetV1PrivateAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAlertsKey() {
  return ['v1', '/v1/private/alerts', 'POST'] as const
}

export function usePostV1PrivateAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.alerts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.alerts.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.alerts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.alerts.post>[0]
        options?: Parameters<typeof client.v1.private.alerts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.alerts.post>[0]
            options?: Parameters<typeof client.v1.private.alerts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAlertsDeleteKey() {
  return ['v1', '/v1/private/alerts/delete', 'POST'] as const
}

export function usePostV1PrivateAlertsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.alerts.delete.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAlertsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.alerts.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.alerts.delete.post>[0]
        options?: Parameters<typeof client.v1.private.alerts.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.alerts.delete.post>[0]
            options?: Parameters<typeof client.v1.private.alerts.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.alerts.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAlertsIdKey(params: Parameters<typeof client.v1.private.alerts>[0]) {
  return ['v1', '/v1/private/alerts/{id}', params] as const
}

export function useGetV1PrivateAlertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAlertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateAlertsIdKey() {
  return ['v1', '/v1/private/alerts/{id}', 'PUT'] as const
}

export function usePutV1PrivateAlertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.alerts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateAlertsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.alerts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.alerts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.alerts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAlertsWebhooksExamplesKey(
  options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/alerts/webhooks/examples', keyArgs] as const
}

export function useGetV1PrivateAlertsWebhooksExamples<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsWebhooksExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts.webhooks.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAlertsWebhooksExamples<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.alerts.webhooks.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAlertsWebhooksExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.examples.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.alerts.webhooks.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAlertsWebhooksTestsKey() {
  return ['v1', '/v1/private/alerts/webhooks/tests', 'POST'] as const
}

export function usePostV1PrivateAlertsWebhooksTests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[0]
      options?: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAlertsWebhooksTestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.alerts.webhooks.tests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[0]
        options?: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[0]
            options?: Parameters<typeof client.v1.private.alerts.webhooks.tests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.alerts.webhooks.tests.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnalyticsQueriesKey() {
  return ['v1', '/v1/private/analytics-queries', 'POST'] as const
}

export function usePostV1PrivateAnalyticsQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnalyticsQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['analytics-queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['analytics-queries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['analytics-queries'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesIdItemsAddKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/add', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesIdItemsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'](params).items.add.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAnnotationQueuesKey(
  options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/annotation-queues', keyArgs] as const
}

export function useGetV1PrivateAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['annotation-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['annotation-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['annotation-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesKey() {
  return ['v1', '/v1/private/annotation-queues', 'POST'] as const
}

export function usePostV1PrivateAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['annotation-queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesBatchKey() {
  return ['v1', '/v1/private/annotation-queues/batch', 'POST'] as const
}

export function usePostV1PrivateAnnotationQueuesBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['annotation-queues']['batch']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['annotation-queues']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'].batch.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesDeleteKey() {
  return ['v1', '/v1/private/annotation-queues/delete', 'POST'] as const
}

export function usePostV1PrivateAnnotationQueuesDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['annotation-queues']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['annotation-queues']['delete']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['annotation-queues']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'].delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAnnotationQueuesIdKey(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
) {
  return ['v1', '/v1/private/annotation-queues/{id}', params] as const
}

export function useGetV1PrivateAnnotationQueuesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['annotation-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAnnotationQueuesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['annotation-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateAnnotationQueuesIdKey() {
  return ['v1', '/v1/private/annotation-queues/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateAnnotationQueuesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateAnnotationQueuesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAnnotationQueuesQueueIdLocksKey(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
) {
  return ['v1', '/v1/private/annotation-queues/{queueId}/locks', params] as const
}

export function useGetV1PrivateAnnotationQueuesQueueIdLocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesQueueIdLocksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['annotation-queues'](params).locks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAnnotationQueuesQueueIdLocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAnnotationQueuesQueueIdLocksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['annotation-queues']>['locks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['annotation-queues'](params).locks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockKey() {
  return ['v1', '/v1/private/annotation-queues/{queueId}/items/{itemId}/lock', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['annotation-queues']>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateAnnotationQueuesQueueIdItemsItemIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'](params)
          .items(params2)
          .lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesIdItemsDeleteKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/delete', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesIdItemsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'](
          params,
        ).items.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAnnotationQueuesIdItemsSearchKey() {
  return ['v1', '/v1/private/annotation-queues/{id}/items/search', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['annotation-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAnnotationQueuesIdItemsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['annotation-queues']>['items']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['annotation-queues'](
          params,
        ).items.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateAssertionResultsKey() {
  return ['v1', '/v1/private/assertion-results', 'PUT'] as const
}

export function usePutV1PrivateAssertionResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['assertion-results']['put']>[0]
      options?: Parameters<(typeof client.v1.private)['assertion-results']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateAssertionResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['assertion-results']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['assertion-results']['put']>[0]
        options?: Parameters<(typeof client.v1.private)['assertion-results']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['assertion-results']['put']>[0]
            options?: Parameters<(typeof client.v1.private)['assertion-results']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['assertion-results'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAttachmentListKey(
  options: Parameters<typeof client.v1.private.attachment.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/attachment/list', keyArgs] as const
}

export function useGetV1PrivateAttachmentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.attachment.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAttachmentListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.attachment.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAttachmentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.attachment.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAttachmentListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.attachment.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAttachmentUploadCompleteKey() {
  return ['v1', '/v1/private/attachment/upload-complete', 'POST'] as const
}

export function usePostV1PrivateAttachmentUploadComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[0]
      options?: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAttachmentUploadCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[0]
        options?: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.attachment)['upload-complete']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private.attachment)['upload-complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.attachment['upload-complete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAttachmentDeleteKey() {
  return ['v1', '/v1/private/attachment/delete', 'POST'] as const
}

export function usePostV1PrivateAttachmentDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.attachment.delete.post>[0]
      options?: Parameters<typeof client.v1.private.attachment.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAttachmentDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.attachment.delete.post>[0]
        options?: Parameters<typeof client.v1.private.attachment.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.attachment.delete.post>[0]
            options?: Parameters<typeof client.v1.private.attachment.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.attachment.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAttachmentDownloadKey(
  options: Parameters<typeof client.v1.private.attachment.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/attachment/download', keyArgs] as const
}

export function useGetV1PrivateAttachmentDownload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.attachment.download.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAttachmentDownloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.attachment.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAttachmentDownload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.attachment.download.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAttachmentDownloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.download.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.attachment.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAttachmentUploadStartKey() {
  return ['v1', '/v1/private/attachment/upload-start', 'POST'] as const
}

export function usePostV1PrivateAttachmentUploadStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[0]
      options?: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAttachmentUploadStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.attachment)['upload-start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[0]
        options?: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[0]
            options?: Parameters<(typeof client.v1.private.attachment)['upload-start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.attachment['upload-start'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateAttachmentUploadKey() {
  return ['v1', '/v1/private/attachment/upload', 'PUT'] as const
}

export function usePutV1PrivateAttachmentUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.attachment.upload.put>[0]
      options: Parameters<typeof client.v1.private.attachment.upload.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateAttachmentUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.attachment.upload.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.attachment.upload.put>[0]
        options: Parameters<typeof client.v1.private.attachment.upload.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.attachment.upload.put>[0]
            options: Parameters<typeof client.v1.private.attachment.upload.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.attachment.upload.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAuthKey() {
  return ['v1', '/v1/private/auth', 'POST'] as const
}

export function usePostV1PrivateAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.auth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.auth.post>[0]
      options?: Parameters<typeof client.v1.private.auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.auth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.auth.post>[0]
        options?: Parameters<typeof client.v1.private.auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.auth.post>[0]
            options?: Parameters<typeof client.v1.private.auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAuthWorkspaceKey() {
  return ['v1', '/v1/private/auth/workspace'] as const
}

export function useGetV1PrivateAuthWorkspace<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.auth.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAuthWorkspaceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.auth.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAuthWorkspace<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.auth.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAuthWorkspaceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.auth.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.auth.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAutomationsEvaluatorsKey(
  options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators', keyArgs] as const
}

export function useGetV1PrivateAutomationsEvaluators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations.evaluators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAutomationsEvaluators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.automations.evaluators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.automations.evaluators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations.evaluators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateAutomationsEvaluatorsKey() {
  return ['v1', '/v1/private/automations/evaluators', 'POST'] as const
}

export function usePostV1PrivateAutomationsEvaluators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.automations.evaluators.post>[0]
      options?: Parameters<typeof client.v1.private.automations.evaluators.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAutomationsEvaluatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.automations.evaluators.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.automations.evaluators.post>[0]
        options?: Parameters<typeof client.v1.private.automations.evaluators.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.automations.evaluators.post>[0]
            options?: Parameters<typeof client.v1.private.automations.evaluators.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.automations.evaluators.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateAutomationsEvaluatorsDeleteKey() {
  return ['v1', '/v1/private/automations/evaluators/delete', 'POST'] as const
}

export function usePostV1PrivateAutomationsEvaluatorsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[0]
      options?: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateAutomationsEvaluatorsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.automations.evaluators.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[0]
        options?: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[0]
            options?: Parameters<typeof client.v1.private.automations.evaluators.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.automations.evaluators.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAutomationsEvaluatorsIdKey(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators/{id}', params, keyArgs] as const
}

export function useGetV1PrivateAutomationsEvaluatorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations
          .evaluators(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAutomationsEvaluatorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations
          .evaluators(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateAutomationsEvaluatorsIdKey() {
  return ['v1', '/v1/private/automations/evaluators/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateAutomationsEvaluatorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.automations.evaluators>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateAutomationsEvaluatorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.automations.evaluators>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.automations.evaluators>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.automations.evaluators>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.automations.evaluators>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.automations
          .evaluators(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateAutomationsEvaluatorsIdLogsKey(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/automations/evaluators/{id}/logs', params, keyArgs] as const
}

export function useGetV1PrivateAutomationsEvaluatorsIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations
          .evaluators(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAutomationsEvaluatorsIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.automations.evaluators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.automations.evaluators>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations
          .evaluators(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesKey(
  params: Parameters<typeof client.v1.private.automations.evaluators.traces>[0],
) {
  return [
    'v1',
    '/v1/private/automations/evaluators/traces/{trace_id}/scoring-statuses',
    params,
  ] as const
}

export function useGetV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators.traces>['scoring-statuses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations.evaluators
          .traces(params)
          ['scoring-statuses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.automations.evaluators.traces>['scoring-statuses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.automations.evaluators
          .traces(params)
          ['scoring-statuses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateChatCompletionsKey() {
  return ['v1', '/v1/private/chat/completions', 'POST'] as const
}

export function usePostV1PrivateChatCompletions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.private.chat.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateChatCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.chat.completions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.chat.completions.post>[0]
        options?: Parameters<typeof client.v1.private.chat.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.chat.completions.post>[0]
            options?: Parameters<typeof client.v1.private.chat.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.chat.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDashboardsKey(
  options?: Parameters<typeof client.v1.private.dashboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/dashboards', keyArgs] as const
}

export function useGetV1PrivateDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.dashboards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.dashboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDashboardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.dashboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDashboardsKey() {
  return ['v1', '/v1/private/dashboards', 'POST'] as const
}

export function usePostV1PrivateDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.dashboards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.dashboards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.dashboards.post>[0]
      options?: Parameters<typeof client.v1.private.dashboards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDashboardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.dashboards.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.dashboards.post>[0]
        options?: Parameters<typeof client.v1.private.dashboards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.dashboards.post>[0]
            options?: Parameters<typeof client.v1.private.dashboards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.dashboards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDashboardsDashboardIdKey(
  params: Parameters<typeof client.v1.private.dashboards>[0],
) {
  return ['v1', '/v1/private/dashboards/{dashboardId}', params] as const
}

export function useGetV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDashboardsDashboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.dashboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDashboardsDashboardIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.dashboards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateDashboardsDashboardIdKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}', 'DELETE'] as const
}

export function useDeleteV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateDashboardsDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .dashboards(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateDashboardsDashboardIdKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}', 'PATCH'] as const
}

export function usePatchV1PrivateDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateDashboardsDashboardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.dashboards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.dashboards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .dashboards(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDashboardsDeleteBatchKey() {
  return ['v1', '/v1/private/dashboards/delete-batch', 'POST'] as const
}

export function usePostV1PrivateDashboardsDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDashboardsDeleteBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.dashboards)['delete-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[0]
        options?: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[0]
            options?: Parameters<(typeof client.v1.private.dashboards)['delete-batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.dashboards['delete-batch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryKey() {
  return ['v1', '/v1/private/dashboards/{dashboardId}/widgets/{widgetId}/query', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.private.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.dashboards>['widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDashboardsDashboardIdWidgetsWidgetIdQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.dashboards>['widgets']>['query']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.dashboards>['widgets']
              >['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.dashboards>['widgets']
              >['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .dashboards(params)
          .widgets(params2)
          .query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdItemsChangesKey() {
  return ['v1', '/v1/private/datasets/{id}/items/changes', 'POST'] as const
}

export function usePostV1PrivateDatasetsIdItemsChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdItemsChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['changes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.changes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateDatasetsItemsBatchKey() {
  return ['v1', '/v1/private/datasets/items/batch', 'PATCH'] as const
}

export function usePatchV1PrivateDatasetsItemsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.items.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.batch.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateDatasetsItemsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.items.batch.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.items.batch.patch>[0]
        options?: Parameters<typeof client.v1.private.datasets.items.batch.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.items.batch.patch>[0]
            options?: Parameters<typeof client.v1.private.datasets.items.batch.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items.batch.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsKey(
  options?: Parameters<typeof client.v1.private.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets', keyArgs] as const
}

export function useGetV1PrivateDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsKey() {
  return ['v1', '/v1/private/datasets', 'POST'] as const
}

export function usePostV1PrivateDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.datasets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.datasets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.post>[0]
        options?: Parameters<typeof client.v1.private.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.post>[0]
            options?: Parameters<typeof client.v1.private.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateDatasetsItemsKey() {
  return ['v1', '/v1/private/datasets/items', 'PUT'] as const
}

export function usePutV1PrivateDatasetsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.items.put>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateDatasetsItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.items.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.items.put>[0]
        options?: Parameters<typeof client.v1.private.datasets.items.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.items.put>[0]
            options?: Parameters<typeof client.v1.private.datasets.items.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsItemsFromCsvKey() {
  return ['v1', '/v1/private/datasets/items/from-csv', 'POST'] as const
}

export function usePostV1PrivateDatasetsItemsFromCsv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsItemsFromCsvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-csv']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[0]
        options?: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[0]
            options?: Parameters<(typeof client.v1.private.datasets.items)['from-csv']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items['from-csv'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsItemsFromJsonKey() {
  return ['v1', '/v1/private/datasets/items/from-json', 'POST'] as const
}

export function usePostV1PrivateDatasetsItemsFromJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsItemsFromJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.datasets.items)['from-json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[0]
        options?: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[0]
            options?: Parameters<(typeof client.v1.private.datasets.items)['from-json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items['from-json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsDatasetIdItemsFromSpansKey() {
  return ['v1', '/v1/private/datasets/{dataset_id}/items/from-spans', 'POST'] as const
}

export function usePostV1PrivateDatasetsDatasetIdItemsFromSpans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsDatasetIdItemsFromSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['from-spans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items['from-spans'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsDatasetIdItemsFromTracesKey() {
  return ['v1', '/v1/private/datasets/{dataset_id}/items/from-traces', 'POST'] as const
}

export function usePostV1PrivateDatasetsDatasetIdItemsFromTraces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsDatasetIdItemsFromTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['items']['from-traces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items['from-traces'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
) {
  return ['v1', '/v1/private/datasets/{id}', params] as const
}

export function useGetV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateDatasetsIdKey() {
  return ['v1', '/v1/private/datasets/{id}', 'PUT'] as const
}

export function usePutV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateDatasetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.datasets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateDatasetsIdKey() {
  return ['v1', '/v1/private/datasets/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateDatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateDatasetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsDeleteKey() {
  return ['v1', '/v1/private/datasets/delete', 'POST'] as const
}

export function usePostV1PrivateDatasetsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.delete.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.delete.post>[0]
        options?: Parameters<typeof client.v1.private.datasets.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.delete.post>[0]
            options?: Parameters<typeof client.v1.private.datasets.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsItemsDeleteKey() {
  return ['v1', '/v1/private/datasets/items/delete', 'POST'] as const
}

export function usePostV1PrivateDatasetsItemsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.items.delete.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsItemsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.items.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.items.delete.post>[0]
        options?: Parameters<typeof client.v1.private.datasets.items.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.items.delete.post>[0]
            options?: Parameters<typeof client.v1.private.datasets.items.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsDeleteBatchKey() {
  return ['v1', '/v1/private/datasets/delete-batch', 'POST'] as const
}

export function usePostV1PrivateDatasetsDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsDeleteBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.datasets)['delete-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[0]
        options?: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[0]
            options?: Parameters<(typeof client.v1.private.datasets)['delete-batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets['delete-batch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsExportJobsJobIdDownloadKey(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
) {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}/download', params] as const
}

export function useGetV1PrivateDatasetsExportJobsJobIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsJobIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.datasets['export-jobs'](params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsExportJobsJobIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsJobIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.datasets['export-jobs'](params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdExpansionsKey() {
  return ['v1', '/v1/private/datasets/{id}/expansions', 'POST'] as const
}

export function usePostV1PrivateDatasetsIdExpansions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdExpansionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.datasets>['expansions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['expansions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .expansions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdItemsExperimentsItemsKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items/experiments/items', params, keyArgs] as const
}

export function useGetV1PrivateDatasetsIdItemsExperimentsItems<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdItemsExperimentsItems<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsRetrieveKey() {
  return ['v1', '/v1/private/datasets/retrieve', 'POST'] as const
}

export function usePostV1PrivateDatasetsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.retrieve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.retrieve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.retrieve.post>[0]
        options?: Parameters<typeof client.v1.private.datasets.retrieve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.retrieve.post>[0]
            options?: Parameters<typeof client.v1.private.datasets.retrieve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.retrieve.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdItemsExperimentsItemsStatsKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options: Parameters<
    ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items/experiments/items/stats', params, keyArgs] as const
}

export function useGetV1PrivateDatasetsIdItemsExperimentsItemsStats<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdItemsExperimentsItemsStats<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.private.datasets>['items']['experiments']['items']['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsExportJobsJobIdKey(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
) {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}', params] as const
}

export function useGetV1PrivateDatasetsExportJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.datasets['export-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsExportJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.datasets['export-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsExportJobsKey() {
  return ['v1', '/v1/private/datasets/export-jobs'] as const
}

export function useGetV1PrivateDatasetsExportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.datasets)['export-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets['export-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsExportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.datasets)['export-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsExportJobsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.datasets)['export-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets['export-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsItemsItemIdKey(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
) {
  return ['v1', '/v1/private/datasets/items/{itemId}', params] as const
}

export function useGetV1PrivateDatasetsItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsItemsItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets.items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsItemsItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets.items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateDatasetsItemsItemIdKey() {
  return ['v1', '/v1/private/datasets/items/{itemId}', 'PATCH'] as const
}

export function usePatchV1PrivateDatasetsItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets.items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateDatasetsItemsItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets.items>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.datasets.items>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets
          .items(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdItemsKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/items', params, keyArgs] as const
}

export function useGetV1PrivateDatasetsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsKey(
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

export function useGetV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v1.private.datasets
      >['items']['experiments']['items']['output']['columns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.output.columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v1.private.datasets
      >['items']['experiments']['items']['output']['columns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdItemsExperimentsItemsOutputColumnsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .items.experiments.items.output.columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateDatasetsExportJobsJobIdMarkViewedKey() {
  return ['v1', '/v1/private/datasets/export-jobs/{jobId}/mark-viewed', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.v1.private.datasets)['export-jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateDatasetsExportJobsJobIdMarkViewedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private.datasets)['export-jobs']>['mark-viewed']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets['export-jobs'](params)[
          'mark-viewed'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdExportKey() {
  return ['v1', '/v1/private/datasets/{id}/export', 'POST'] as const
}

export function usePostV1PrivateDatasetsIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.datasets>['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsItemsExperimentsItemsStreamKey() {
  return ['v1', '/v1/private/datasets/items/experiments/items/stream', 'POST'] as const
}

export function usePostV1PrivateDatasetsItemsExperimentsItemsStream<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsItemsExperimentsItemsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.items.experiments.items.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.items.experiments.items.stream.post>[0]
        options?: Parameters<
          typeof client.v1.private.datasets.items.experiments.items.stream.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v1.private.datasets.items.experiments.items.stream.post
            >[0]
            options?: Parameters<
              typeof client.v1.private.datasets.items.experiments.items.stream.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.private.datasets.items.experiments.items.stream.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsItemsStreamKey() {
  return ['v1', '/v1/private/datasets/items/stream', 'POST'] as const
}

export function usePostV1PrivateDatasetsItemsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.datasets.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.datasets.items.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsItemsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.datasets.items.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.datasets.items.stream.post>[0]
        options?: Parameters<typeof client.v1.private.datasets.items.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.datasets.items.stream.post>[0]
            options?: Parameters<typeof client.v1.private.datasets.items.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.datasets.items.stream.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdVersionsDiffKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
) {
  return ['v1', '/v1/private/datasets/{id}/versions/diff', params] as const
}

export function useGetV1PrivateDatasetsIdVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsDiffKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdVersionsDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsDiffKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['diff']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.diff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}/tags', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdVersionsHashVersionHashTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.hash(params2)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/{versionHash}/tags/{tag}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']>['tags']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateDatasetsIdVersionsVersionHashTagsTagKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions(params2)
          .tags(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdVersionsHashVersionHashKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
) {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}', params, params2] as const
}

export function useGetV1PrivateDatasetsIdVersionsHashVersionHash<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsHashVersionHashKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.hash(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdVersionsHashVersionHash<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsHashVersionHashKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.hash(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateDatasetsIdVersionsHashVersionHashKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/hash/{versionHash}', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateDatasetsIdVersionsHashVersionHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['hash']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.hash(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateDatasetsIdVersionsKey(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/datasets/{id}/versions', params, keyArgs] as const
}

export function useGetV1PrivateDatasetsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateDatasetsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.datasets>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateDatasetsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.datasets(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdVersionsRestoreKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/restore', 'POST'] as const
}

export function usePostV1PrivateDatasetsIdVersionsRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdVersionsRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['versions']['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateDatasetsIdVersionsRetrieveKey() {
  return ['v1', '/v1/private/datasets/{id}/versions/retrieve', 'POST'] as const
}

export function usePostV1PrivateDatasetsIdVersionsRetrieve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateDatasetsIdVersionsRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.datasets>['versions']['retrieve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .datasets(params)
          .versions.retrieve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateEnvironmentsKey() {
  return ['v1', '/v1/private/environments'] as const
}

export function useGetV1PrivateEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateEnvironmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.environments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateEnvironmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.environments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateEnvironmentsKey() {
  return ['v1', '/v1/private/environments', 'POST'] as const
}

export function usePostV1PrivateEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.environments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.environments.post>[0]
      options?: Parameters<typeof client.v1.private.environments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.environments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.environments.post>[0]
        options?: Parameters<typeof client.v1.private.environments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.environments.post>[0]
            options?: Parameters<typeof client.v1.private.environments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateEnvironmentsDeleteKey() {
  return ['v1', '/v1/private/environments/delete', 'POST'] as const
}

export function usePostV1PrivateEnvironmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.environments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.environments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateEnvironmentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.environments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.environments.delete.post>[0]
        options?: Parameters<typeof client.v1.private.environments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.environments.delete.post>[0]
            options?: Parameters<typeof client.v1.private.environments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.environments.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateEnvironmentsIdKey(
  params: Parameters<typeof client.v1.private.environments>[0],
) {
  return ['v1', '/v1/private/environments/{id}', params] as const
}

export function useGetV1PrivateEnvironmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateEnvironmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateEnvironmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateEnvironmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateEnvironmentsIdKey() {
  return ['v1', '/v1/private/environments/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateEnvironmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateEnvironmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.environments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .environments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateExperimentsBatchKey() {
  return ['v1', '/v1/private/experiments/batch', 'PATCH'] as const
}

export function usePatchV1PrivateExperimentsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.experiments.batch.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateExperimentsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.batch.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.batch.patch>[0]
        options?: Parameters<typeof client.v1.private.experiments.batch.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.batch.patch>[0]
            options?: Parameters<typeof client.v1.private.experiments.batch.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.batch.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateExperimentsCancelKey() {
  return ['v1', '/v1/private/experiments/cancel', 'PUT'] as const
}

export function usePutV1PrivateExperimentsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.cancel.put>[0]
      options?: Parameters<typeof client.v1.private.experiments.cancel.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateExperimentsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.cancel.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.cancel.put>[0]
        options?: Parameters<typeof client.v1.private.experiments.cancel.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.cancel.put>[0]
            options?: Parameters<typeof client.v1.private.experiments.cancel.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.cancel.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsKey(
  options?: Parameters<typeof client.v1.private.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments', keyArgs] as const
}

export function useGetV1PrivateExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.experiments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.experiments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsKey() {
  return ['v1', '/v1/private/experiments', 'POST'] as const
}

export function usePostV1PrivateExperiments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.experiments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsItemsKey() {
  return ['v1', '/v1/private/experiments/items', 'POST'] as const
}

export function usePostV1PrivateExperimentsItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.items.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.items.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.items.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.items.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsItemsDeleteKey() {
  return ['v1', '/v1/private/experiments/items/delete', 'POST'] as const
}

export function usePostV1PrivateExperimentsItemsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.items.delete.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsItemsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.items.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.items.delete.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.items.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.items.delete.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.items.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.items.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsDeleteKey() {
  return ['v1', '/v1/private/experiments/delete', 'POST'] as const
}

export function usePostV1PrivateExperimentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.delete.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.delete.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsExecuteKey() {
  return ['v1', '/v1/private/experiments/execute', 'POST'] as const
}

export function usePostV1PrivateExperimentsExecute<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.execute.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.execute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.execute.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.execute.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.execute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.execute.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.execute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.execute.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateExperimentsItemsBulkKey() {
  return ['v1', '/v1/private/experiments/items/bulk', 'PUT'] as const
}

export function usePutV1PrivateExperimentsItemsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.items.bulk.put>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateExperimentsItemsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.items.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.items.bulk.put>[0]
        options?: Parameters<typeof client.v1.private.experiments.items.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.items.bulk.put>[0]
            options?: Parameters<typeof client.v1.private.experiments.items.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.items.bulk.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsFeedbackScoresNamesKey(
  options?: Parameters<
    (typeof client.v1.private.experiments)['feedback-scores']['names']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/feedback-scores/names', keyArgs] as const
}

export function useGetV1PrivateExperimentsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.experiments['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperimentsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private.experiments)['feedback-scores']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.experiments['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsGroupsKey(
  options?: Parameters<typeof client.v1.private.experiments.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/groups', keyArgs] as const
}

export function useGetV1PrivateExperimentsGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperimentsGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsGroupsAggregationsKey(
  options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/experiments/groups/aggregations', keyArgs] as const
}

export function useGetV1PrivateExperimentsGroupsAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsGroupsAggregationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.experiments.groups.aggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperimentsGroupsAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.experiments.groups.aggregations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsGroupsAggregationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.groups.aggregations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.experiments.groups.aggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsFinishKey() {
  return ['v1', '/v1/private/experiments/finish', 'POST'] as const
}

export function usePostV1PrivateExperimentsFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.finish.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.finish.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsFinishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.finish.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.finish.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.finish.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.finish.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.finish.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.finish.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsIdKey(
  params: Parameters<typeof client.v1.private.experiments>[0],
) {
  return ['v1', '/v1/private/experiments/{id}', params] as const
}

export function useGetV1PrivateExperimentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.experiments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperimentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.experiments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateExperimentsIdKey() {
  return ['v1', '/v1/private/experiments/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateExperimentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateExperimentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.experiments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .experiments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateExperimentsItemsIdKey(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
) {
  return ['v1', '/v1/private/experiments/items/{id}', params] as const
}

export function useGetV1PrivateExperimentsItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.experiments.items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateExperimentsItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.experiments.items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.experiments.items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateExperimentsItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.experiments.items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.experiments.items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsItemsStreamKey() {
  return ['v1', '/v1/private/experiments/items/stream', 'POST'] as const
}

export function usePostV1PrivateExperimentsItemsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.items.stream.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.items.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsItemsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.items.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.items.stream.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.items.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.items.stream.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.items.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.items.stream.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateExperimentsStreamKey() {
  return ['v1', '/v1/private/experiments/stream', 'POST'] as const
}

export function usePostV1PrivateExperimentsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.experiments.stream.post>[0]
      options?: Parameters<typeof client.v1.private.experiments.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateExperimentsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.experiments.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.experiments.stream.post>[0]
        options?: Parameters<typeof client.v1.private.experiments.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.experiments.stream.post>[0]
            options?: Parameters<typeof client.v1.private.experiments.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.experiments.stream.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateFeedbackDefinitionsKey(
  options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/feedback-definitions', keyArgs] as const
}

export function useGetV1PrivateFeedbackDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateFeedbackDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['feedback-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateFeedbackDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['feedback-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateFeedbackDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['feedback-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateFeedbackDefinitionsKey() {
  return ['v1', '/v1/private/feedback-definitions', 'POST'] as const
}

export function usePostV1PrivateFeedbackDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateFeedbackDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['feedback-definitions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['feedback-definitions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateFeedbackDefinitionsIdKey(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
) {
  return ['v1', '/v1/private/feedback-definitions/{id}', params] as const
}

export function useGetV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateFeedbackDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['feedback-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateFeedbackDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['feedback-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateFeedbackDefinitionsIdKey() {
  return ['v1', '/v1/private/feedback-definitions/{id}', 'PUT'] as const
}

export function usePutV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateFeedbackDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['feedback-definitions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['feedback-definitions'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateFeedbackDefinitionsIdKey() {
  return ['v1', '/v1/private/feedback-definitions/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateFeedbackDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['feedback-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateFeedbackDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['feedback-definitions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['feedback-definitions'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateFeedbackDefinitionsDeleteKey() {
  return ['v1', '/v1/private/feedback-definitions/delete', 'POST'] as const
}

export function usePostV1PrivateFeedbackDefinitionsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateFeedbackDefinitionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['feedback-definitions']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['feedback-definitions']['delete']['post']>[0]
        options?: Parameters<
          (typeof client.v1.private)['feedback-definitions']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private)['feedback-definitions']['delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private)['feedback-definitions']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['feedback-definitions'].delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelKey() {
  return ['v1', '/v1/private/guardrails/models/{id}/runs/{runId}/cancel', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsModelsIdRunsRunIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsModelsKey(
  options?: Parameters<typeof client.v1.private.guardrails.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/models', keyArgs] as const
}

export function useGetV1PrivateGuardrailsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.guardrails.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.guardrails.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsModelsKey() {
  return ['v1', '/v1/private/guardrails/models', 'POST'] as const
}

export function usePostV1PrivateGuardrailsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.guardrails.models.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.models.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.models.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.guardrails.models.post>[0]
        options?: Parameters<typeof client.v1.private.guardrails.models.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.guardrails.models.post>[0]
            options?: Parameters<typeof client.v1.private.guardrails.models.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails.models.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsModelsIdKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
) {
  return ['v1', '/v1/private/guardrails/models/{id}', params] as const
}

export function useGetV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateGuardrailsModelsIdKey() {
  return ['v1', '/v1/private/guardrails/models/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateGuardrailsModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.guardrails.models>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateGuardrailsModelsIdKey() {
  return ['v1', '/v1/private/guardrails/models/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateGuardrailsModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateGuardrailsModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsModelsIdRunsKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/models/{id}/runs', params, keyArgs] as const
}

export function useGetV1PrivateGuardrailsModelsIdRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsModelsIdRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsModelsIdRunsKey() {
  return ['v1', '/v1/private/guardrails/models/{id}/runs', 'POST'] as const
}

export function usePostV1PrivateGuardrailsModelsIdRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsModelsIdRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.guardrails.models>['runs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsModelsIdRunsRunIdKey(
  params: Parameters<typeof client.v1.private.guardrails.models>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.guardrails.models>['runs']>[0],
) {
  return ['v1', '/v1/private/guardrails/models/{id}/runs/{runId}', params, params2] as const
}

export function useGetV1PrivateGuardrailsModelsIdRunsRunId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsModelsIdRunsRunId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsModelsIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.guardrails.models>['runs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .models(params)
          .runs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsPoliciesKey(
  options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/guardrails/policies', keyArgs] as const
}

export function useGetV1PrivateGuardrailsPolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsPolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.guardrails.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.policies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsPoliciesKey() {
  return ['v1', '/v1/private/guardrails/policies', 'POST'] as const
}

export function usePostV1PrivateGuardrailsPolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.guardrails.policies.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.policies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.policies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.guardrails.policies.post>[0]
        options?: Parameters<typeof client.v1.private.guardrails.policies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.guardrails.policies.post>[0]
            options?: Parameters<typeof client.v1.private.guardrails.policies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails.policies.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateGuardrailsPoliciesIdKey(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
) {
  return ['v1', '/v1/private/guardrails/policies/{id}', params] as const
}

export function useGetV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsPoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .policies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateGuardrailsPoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.guardrails
          .policies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateGuardrailsPoliciesIdKey() {
  return ['v1', '/v1/private/guardrails/policies/{id}', 'PUT'] as const
}

export function usePutV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateGuardrailsPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .policies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateGuardrailsPoliciesIdKey() {
  return ['v1', '/v1/private/guardrails/policies/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateGuardrailsPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.guardrails.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateGuardrailsPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.guardrails.policies>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.guardrails.policies>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails
          .policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsKey() {
  return ['v1', '/v1/private/guardrails', 'POST'] as const
}

export function usePostV1PrivateGuardrails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.guardrails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.guardrails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.guardrails.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.guardrails.post>[0]
        options?: Parameters<typeof client.v1.private.guardrails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.guardrails.post>[0]
            options?: Parameters<typeof client.v1.private.guardrails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateGuardrailsValidationsKey() {
  return ['v1', '/v1/private/guardrails/validations', 'POST'] as const
}

export function usePostV1PrivateGuardrailsValidations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.guardrails.validations.post>[0]
      options?: Parameters<typeof client.v1.private.guardrails.validations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateGuardrailsValidationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.guardrails.validations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.guardrails.validations.post>[0]
        options?: Parameters<typeof client.v1.private.guardrails.validations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.guardrails.validations.post>[0]
            options?: Parameters<typeof client.v1.private.guardrails.validations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.guardrails.validations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateInsightsViewsKey(
  options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/insights-views', keyArgs] as const
}

export function useGetV1PrivateInsightsViews<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateInsightsViewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['insights-views'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateInsightsViews<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['insights-views']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateInsightsViewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['insights-views']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['insights-views'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateInsightsViewsKey() {
  return ['v1', '/v1/private/insights-views', 'POST'] as const
}

export function usePostV1PrivateInsightsViews<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['insights-views']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['insights-views']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateInsightsViewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['insights-views']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['insights-views']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['insights-views']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['insights-views']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['insights-views']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['insights-views'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateInsightsViewsInsightsViewIdKey(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
) {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', params] as const
}

export function useGetV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateInsightsViewsInsightsViewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['insights-views'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateInsightsViewsInsightsViewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['insights-views'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateInsightsViewsInsightsViewIdKey() {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', 'DELETE'] as const
}

export function useDeleteV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateInsightsViewsInsightsViewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['insights-views']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['insights-views'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateInsightsViewsInsightsViewIdKey() {
  return ['v1', '/v1/private/insights-views/{insightsViewId}', 'PATCH'] as const
}

export function usePatchV1PrivateInsightsViewsInsightsViewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateInsightsViewsInsightsViewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['insights-views']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['insights-views'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateInsightsViewsDeleteBatchKey() {
  return ['v1', '/v1/private/insights-views/delete-batch', 'POST'] as const
}

export function usePostV1PrivateInsightsViewsDeleteBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateInsightsViewsDeleteBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['insights-views']['delete-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['insights-views']['delete-batch']['post']>[0]
        options?: Parameters<
          (typeof client.v1.private)['insights-views']['delete-batch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private)['insights-views']['delete-batch']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private)['insights-views']['delete-batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['insights-views']['delete-batch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryKey() {
  return [
    'v1',
    '/v1/private/insights-views/{insightsViewId}/widgets/{widgetId}/query',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.v1.private)['insights-views']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.private)['insights-views']>['widgets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['insights-views'](params)
          .widgets(params2)
          .query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLlmModelsKey() {
  return ['v1', '/v1/private/llm/models'] as const
}

export function useGetV1PrivateLlmModels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.llm.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PrivateLlmModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.llm.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLlmModels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.llm.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.llm.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PrivateLlmModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.llm.models.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.llm.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateLlmModelsProfilesKey() {
  return ['v1', '/v1/private/llm/models/profiles'] as const
}

export function useGetV1PrivateLlmModelsProfiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.llm.models.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmModelsProfilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.llm.models.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLlmModelsProfiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.llm.models.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmModelsProfilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.llm.models.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.llm.models.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLlmProviderKeyDeleteKey() {
  return ['v1', '/v1/private/llm-provider-key/delete', 'POST'] as const
}

export function usePostV1PrivateLlmProviderKeyDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLlmProviderKeyDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['llm-provider-key']['delete']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['llm-provider-key']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['llm-provider-key'].delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLlmProviderKeyKey() {
  return ['v1', '/v1/private/llm-provider-key'] as const
}

export function useGetV1PrivateLlmProviderKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['llm-provider-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['llm-provider-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLlmProviderKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['llm-provider-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['llm-provider-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLlmProviderKeyKey() {
  return ['v1', '/v1/private/llm-provider-key', 'POST'] as const
}

export function usePostV1PrivateLlmProviderKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLlmProviderKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['llm-provider-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['llm-provider-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['llm-provider-key'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLlmProviderKeyIdKey(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
) {
  return ['v1', '/v1/private/llm-provider-key/{id}', params] as const
}

export function useGetV1PrivateLlmProviderKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['llm-provider-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLlmProviderKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['llm-provider-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateLlmProviderKeyIdKey() {
  return ['v1', '/v1/private/llm-provider-key/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateLlmProviderKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['llm-provider-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateLlmProviderKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['llm-provider-key']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['llm-provider-key'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLlmProviderKeyOpenrouterRegionKey() {
  return ['v1', '/v1/private/llm-provider-key/openrouter/region'] as const
}

export function useGetV1PrivateLlmProviderKeyOpenrouterRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyOpenrouterRegionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['llm-provider-key'].openrouter.region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLlmProviderKeyOpenrouterRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLlmProviderKeyOpenrouterRegionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private)['llm-provider-key']['openrouter']['region']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['llm-provider-key'].openrouter.region.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLlmProviderKeyAuthConfigTestKey() {
  return ['v1', '/v1/private/llm-provider-key/auth-config/test', 'POST'] as const
}

export function usePostV1PrivateLlmProviderKeyAuthConfigTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLlmProviderKeyAuthConfigTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private)['llm-provider-key']['auth-config']['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['llm-provider-key'][
          'auth-config'
        ].test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersJobsJobIdLogsKey(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/logs', params, keyArgs] as const
}

export function useGetV1PrivateLocalRunnersJobsJobIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersJobsJobIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunnersJobsJobIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersJobsJobIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersJobsJobIdLogsKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/logs', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersJobsJobIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersJobsJobIdLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['logs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersJobsJobIdCancelKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/cancel', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersJobsJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/bridge/commands', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](
          params,
        ).bridge.commands.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersJobsKey() {
  return ['v1', '/v1/private/local-runners/jobs', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['local-runners']['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['local-runners']['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'].jobs.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersRunnerIdKey(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
) {
  return ['v1', '/v1/private/local-runners/{runnerId}', params] as const
}

export function useGetV1PrivateLocalRunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateLocalRunnersRunnerIdKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}', 'DELETE'] as const
}

export function useDeleteV1PrivateLocalRunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateLocalRunnersRunnerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdKey(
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

export function useGetV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'](params)
          .bridge.commands(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'](params)
          .bridge.commands(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersJobsJobIdKey(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
) {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}', params] as const
}

export function useGetV1PrivateLocalRunnersJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunnersJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersRunnerIdHeartbeatsKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/heartbeats', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersRunnerIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersRunnerIdHeartbeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['heartbeats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params).heartbeats.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersRunnerIdJobsKey(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners/{runnerId}/jobs', params, keyArgs] as const
}

export function useGetV1PrivateLocalRunnersRunnerIdJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['local-runners'](params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunnersRunnerIdJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersRunnerIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private['local-runners'](params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateLocalRunnersKey(
  options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/local-runners', keyArgs] as const
}

export function useGetV1PrivateLocalRunners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateLocalRunners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['local-runners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateLocalRunnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['local-runners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['local-runners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/bridge/commands/next', 'POST'] as const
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
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsNextKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](
          params,
        ).bridge.commands.next.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersRunnerIdJobsNextKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/jobs/next', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersRunnerIdJobsNext<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersRunnerIdJobsNextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['jobs']['next']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params).jobs.next.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateLocalRunnersRunnerIdChecklistKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/checklist', 'PATCH'] as const
}

export function usePatchV1PrivateLocalRunnersRunnerIdChecklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateLocalRunnersRunnerIdChecklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['checklist']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params).checklist.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateLocalRunnersRunnerIdAgentsKey() {
  return ['v1', '/v1/private/local-runners/{runnerId}/agents', 'PUT'] as const
}

export function usePutV1PrivateLocalRunnersRunnerIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateLocalRunnersRunnerIdAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']>['agents']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params).agents.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsKey() {
  return [
    'v1',
    '/v1/private/local-runners/{runnerId}/bridge/commands/{commandId}/results',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.v1.private)['local-runners']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.private)['local-runners']>['bridge']['commands']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners'](params)
          .bridge.commands(params2)
          .results.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLocalRunnersJobsJobIdResultsKey() {
  return ['v1', '/v1/private/local-runners/jobs/{jobId}/results', 'POST'] as const
}

export function usePostV1PrivateLocalRunnersJobsJobIdResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private)['local-runners']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLocalRunnersJobsJobIdResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.private)['local-runners']['jobs']>['results']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['local-runners']
          .jobs(params)
          .results.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateManualEvaluationSpansKey() {
  return ['v1', '/v1/private/manual-evaluation/spans', 'POST'] as const
}

export function usePostV1PrivateManualEvaluationSpans<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateManualEvaluationSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['spans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['manual-evaluation']['spans']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['manual-evaluation']['spans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['manual-evaluation'].spans.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateManualEvaluationThreadsKey() {
  return ['v1', '/v1/private/manual-evaluation/threads', 'POST'] as const
}

export function usePostV1PrivateManualEvaluationThreads<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateManualEvaluationThreadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['threads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['manual-evaluation']['threads']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['manual-evaluation']['threads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['manual-evaluation'].threads.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateManualEvaluationTracesKey() {
  return ['v1', '/v1/private/manual-evaluation/traces', 'POST'] as const
}

export function usePostV1PrivateManualEvaluationTraces<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateManualEvaluationTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['manual-evaluation']['traces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['manual-evaluation']['traces']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private)['manual-evaluation']['traces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['manual-evaluation'].traces.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateOllamaModelsKey() {
  return ['v1', '/v1/private/ollama/models', 'POST'] as const
}

export function usePostV1PrivateOllamaModels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.ollama.models.post>[0]
      options?: Parameters<typeof client.v1.private.ollama.models.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateOllamaModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.ollama.models.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.ollama.models.post>[0]
        options?: Parameters<typeof client.v1.private.ollama.models.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.ollama.models.post>[0]
            options?: Parameters<typeof client.v1.private.ollama.models.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.ollama.models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateOllamaTestConnectionKey() {
  return ['v1', '/v1/private/ollama/test-connection', 'POST'] as const
}

export function usePostV1PrivateOllamaTestConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[0]
      options?: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateOllamaTestConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.ollama)['test-connection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[0]
        options?: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[0]
            options?: Parameters<(typeof client.v1.private.ollama)['test-connection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.ollama['test-connection'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateOllieStateKey() {
  return ['v1', '/v1/private/ollie/state'] as const
}

export function useGetV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.ollie.state.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOllieStateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.ollie.state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.ollie.state.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOllieStateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.ollie.state.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.ollie.state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateOllieStateKey() {
  return ['v1', '/v1/private/ollie/state', 'PUT'] as const
}

export function usePutV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.ollie.state.put>[0]
      options?: Parameters<typeof client.v1.private.ollie.state.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateOllieStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.ollie.state.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.ollie.state.put>[0]
        options?: Parameters<typeof client.v1.private.ollie.state.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.ollie.state.put>[0]
            options?: Parameters<typeof client.v1.private.ollie.state.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.ollie.state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateOllieStateKey() {
  return ['v1', '/v1/private/ollie/state', 'DELETE'] as const
}

export function useDeleteV1PrivateOllieState<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.private.ollie.state.delete>[0]
      options?: Parameters<typeof client.v1.private.ollie.state.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateOllieStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.ollie.state.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.private.ollie.state.delete>[0]
        options?: Parameters<typeof client.v1.private.ollie.state.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.private.ollie.state.delete>[0]
            options?: Parameters<typeof client.v1.private.ollie.state.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.ollie.state.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateOtelV1TracesKey() {
  return ['v1', '/v1/private/otel/v1/traces', 'POST'] as const
}

export function usePostV1PrivateOtelV1Traces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.otel.v1.traces.post>[0]
      options?: Parameters<typeof client.v1.private.otel.v1.traces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateOtelV1TracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.otel.v1.traces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.otel.v1.traces.post>[0]
        options?: Parameters<typeof client.v1.private.otel.v1.traces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.otel.v1.traces.post>[0]
            options?: Parameters<typeof client.v1.private.otel.v1.traces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.otel.v1.traces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateOptimizationsKey(
  options?: Parameters<typeof client.v1.private.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/optimizations', keyArgs] as const
}

export function useGetV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateOptimizationsKey() {
  return ['v1', '/v1/private/optimizations', 'PUT'] as const
}

export function usePutV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.optimizations.put>[0]
      options?: Parameters<typeof client.v1.private.optimizations.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateOptimizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.optimizations.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.optimizations.put>[0]
        options?: Parameters<typeof client.v1.private.optimizations.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.optimizations.put>[0]
            options?: Parameters<typeof client.v1.private.optimizations.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.optimizations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateOptimizationsKey() {
  return ['v1', '/v1/private/optimizations', 'POST'] as const
}

export function usePostV1PrivateOptimizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.optimizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.optimizations.post>[0]
      options?: Parameters<typeof client.v1.private.optimizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateOptimizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.optimizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.optimizations.post>[0]
        options?: Parameters<typeof client.v1.private.optimizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.optimizations.post>[0]
            options?: Parameters<typeof client.v1.private.optimizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.optimizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateOptimizationsDeleteKey() {
  return ['v1', '/v1/private/optimizations/delete', 'POST'] as const
}

export function usePostV1PrivateOptimizationsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.optimizations.delete.post>[0]
      options?: Parameters<typeof client.v1.private.optimizations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateOptimizationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.optimizations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.optimizations.delete.post>[0]
        options?: Parameters<typeof client.v1.private.optimizations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.optimizations.delete.post>[0]
            options?: Parameters<typeof client.v1.private.optimizations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.optimizations.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateOptimizationsIdKey(
  params: Parameters<typeof client.v1.private.optimizations>[0],
) {
  return ['v1', '/v1/private/optimizations/{id}', params] as const
}

export function useGetV1PrivateOptimizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateOptimizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateOptimizationsIdKey() {
  return ['v1', '/v1/private/optimizations/{id}', 'PUT'] as const
}

export function usePutV1PrivateOptimizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateOptimizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.optimizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.optimizations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .optimizations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateOptimizationsStudioIdLogsKey(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
) {
  return ['v1', '/v1/private/optimizations/studio/{id}/logs', params] as const
}

export function useGetV1PrivateOptimizationsStudioIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsStudioIdLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations
          .studio(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateOptimizationsStudioIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.optimizations.studio>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateOptimizationsStudioIdLogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.optimizations.studio>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.optimizations
          .studio(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivatePairingSessionsSessionIdActivateKey() {
  return ['v1', '/v1/private/pairing/sessions/{sessionId}/activate', 'POST'] as const
}

export function usePostV1PrivatePairingSessionsSessionIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.pairing.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePairingSessionsSessionIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.pairing.sessions>['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.pairing
          .sessions(params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePairingSessionsKey() {
  return ['v1', '/v1/private/pairing/sessions', 'POST'] as const
}

export function usePostV1PrivatePairingSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.pairing.sessions.post>[0]
      options?: Parameters<typeof client.v1.private.pairing.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePairingSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.pairing.sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.pairing.sessions.post>[0]
        options?: Parameters<typeof client.v1.private.pairing.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.pairing.sessions.post>[0]
            options?: Parameters<typeof client.v1.private.pairing.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.pairing.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdAlertsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/alerts', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdAlertsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdAlertsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdDashboardsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/dashboards', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdDashboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdDashboards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdDashboardsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['dashboards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .dashboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdDatasetsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/datasets', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdDatasetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['datasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdDatasetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdExperimentsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/experiments', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdOptimizationsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/optimizations', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdOptimizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdOptimizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdOptimizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdOptimizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['optimizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdPromptsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/prompts', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdPrompts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdPromptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdPrompts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['prompts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdPromptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['prompts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsKey(
  options?: Parameters<typeof client.v1.private.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects', keyArgs] as const
}

export function useGetV1PrivateProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateProjectsKey() {
  return ['v1', '/v1/private/projects', 'POST'] as const
}

export function usePostV1PrivateProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.projects.post>[0]
      options?: Parameters<typeof client.v1.private.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.projects.post>[0]
        options?: Parameters<typeof client.v1.private.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.projects.post>[0]
            options?: Parameters<typeof client.v1.private.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsIdKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{id}', params] as const
}

export function useGetV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateProjectsIdKey() {
  return ['v1', '/v1/private/projects/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateProjectsIdKey() {
  return ['v1', '/v1/private/projects/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.projects>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateProjectsDeleteKey() {
  return ['v1', '/v1/private/projects/delete', 'POST'] as const
}

export function usePostV1PrivateProjectsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.projects.delete.post>[0]
      options?: Parameters<typeof client.v1.private.projects.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.projects.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.projects.delete.post>[0]
        options?: Parameters<typeof client.v1.private.projects.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.projects.delete.post>[0]
            options?: Parameters<typeof client.v1.private.projects.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.projects.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsFeedbackScoresNamesKey(
  options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/feedback-scores/names', keyArgs] as const
}

export function useGetV1PrivateProjectsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.projects['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.projects)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.projects['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateProjectsIdTokenUsageNamesKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{id}/token-usage/names', params] as const
}

export function useGetV1PrivateProjectsIdTokenUsageNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsIdTokenUsageNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          ['token-usage'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsIdTokenUsageNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsIdTokenUsageNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['token-usage']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          ['token-usage'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateProjectsIdKpiCardsKey() {
  return ['v1', '/v1/private/projects/{id}/kpi-cards', 'POST'] as const
}

export function usePostV1PrivateProjectsIdKpiCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsIdKpiCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.projects>['kpi-cards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          ['kpi-cards'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateProjectsIdMetricsKey() {
  return ['v1', '/v1/private/projects/{id}/metrics', 'POST'] as const
}

export function usePostV1PrivateProjectsIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsIdMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['metrics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.projects>['metrics']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.projects>['metrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsStatsKey(
  options?: Parameters<typeof client.v1.private.projects.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/stats', keyArgs] as const
}

export function useGetV1PrivateProjectsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.projects.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.projects.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.projects.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateProjectsRetrieveKey() {
  return ['v1', '/v1/private/projects/retrieve', 'POST'] as const
}

export function usePostV1PrivateProjectsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.projects.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.projects.retrieve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.projects.retrieve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.projects.retrieve.post>[0]
        options?: Parameters<typeof client.v1.private.projects.retrieve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.projects.retrieve.post>[0]
            options?: Parameters<typeof client.v1.private.projects.retrieve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.projects.retrieve.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivatePromptsKey(
  options?: Parameters<typeof client.v1.private.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts', keyArgs] as const
}

export function useGetV1PrivatePrompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePrompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivatePromptsKey() {
  return ['v1', '/v1/private/prompts', 'POST'] as const
}

export function usePostV1PrivatePrompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.prompts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.prompts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.prompts.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.prompts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.prompts.post>[0]
        options?: Parameters<typeof client.v1.private.prompts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.prompts.post>[0]
            options?: Parameters<typeof client.v1.private.prompts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePromptsVersionsKey() {
  return ['v1', '/v1/private/prompts/versions', 'POST'] as const
}

export function usePostV1PrivatePromptsVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.prompts.versions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.prompts.versions.post>[0]
        options?: Parameters<typeof client.v1.private.prompts.versions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.prompts.versions.post>[0]
            options?: Parameters<typeof client.v1.private.prompts.versions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivatePromptsVersionsKey() {
  return ['v1', '/v1/private/prompts/versions', 'PATCH'] as const
}

export function usePatchV1PrivatePromptsVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.patch>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivatePromptsVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.prompts.versions.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.prompts.versions.patch>[0]
        options?: Parameters<typeof client.v1.private.prompts.versions.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.prompts.versions.patch>[0]
            options?: Parameters<typeof client.v1.private.prompts.versions.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.versions.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivatePromptsIdKey(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts/{id}', params, keyArgs] as const
}

export function useGetV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivatePromptsIdKey() {
  return ['v1', '/v1/private/prompts/{id}', 'PUT'] as const
}

export function usePutV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivatePromptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.prompts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivatePromptsIdKey() {
  return ['v1', '/v1/private/prompts/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivatePromptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivatePromptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.prompts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .prompts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePromptsDeleteKey() {
  return ['v1', '/v1/private/prompts/delete', 'POST'] as const
}

export function usePostV1PrivatePromptsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.prompts.delete.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.prompts.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.prompts.delete.post>[0]
        options?: Parameters<typeof client.v1.private.prompts.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.prompts.delete.post>[0]
            options?: Parameters<typeof client.v1.private.prompts.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivatePromptsByCommitCommitKey(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
) {
  return ['v1', '/v1/private/prompts/by-commit/{commit}', params] as const
}

export function useGetV1PrivatePromptsByCommitCommit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsByCommitCommitKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.prompts['by-commit'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePromptsByCommitCommit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.private.prompts)['by-commit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsByCommitCommitKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.private.prompts)['by-commit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.prompts['by-commit'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivatePromptsVersionsVersionIdKey(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
) {
  return ['v1', '/v1/private/prompts/versions/{versionId}', params] as const
}

export function useGetV1PrivatePromptsVersionsVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts.versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsVersionsVersionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts.versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePromptsVersionsVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts.versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsVersionsVersionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts.versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivatePromptsPromptIdVersionsByNumberVersionNumberKey(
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

export function useGetV1PrivatePromptsPromptIdVersionsByNumberVersionNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsPromptIdVersionsByNumberVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .prompts(params)
          .versions['by-number'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePromptsPromptIdVersionsByNumberVersionNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsPromptIdVersionsByNumberVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['by-number']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .prompts(params)
          .versions['by-number'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivatePromptsIdVersionsKey(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/prompts/{id}/versions', params, keyArgs] as const
}

export function useGetV1PrivatePromptsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivatePromptsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivatePromptsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivatePromptsRetrieveByCommitsKey() {
  return ['v1', '/v1/private/prompts/retrieve-by-commits', 'POST'] as const
}

export function usePostV1PrivatePromptsRetrieveByCommits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[0]
      options?: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsRetrieveByCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[0]
        options?: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.prompts)['retrieve-by-commits']['post']>[0]
            options?: Parameters<
              (typeof client.v1.private.prompts)['retrieve-by-commits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts['retrieve-by-commits'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreKey() {
  return ['v1', '/v1/private/prompts/{promptId}/versions/{versionId}/restore', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.private.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.prompts>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsPromptIdVersionsVersionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.prompts>['versions']>['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.prompts>['versions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.prompts>['versions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .prompts(params)
          .versions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePromptsVersionsRetrieveKey() {
  return ['v1', '/v1/private/prompts/versions/retrieve', 'POST'] as const
}

export function usePostV1PrivatePromptsVersionsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsVersionsRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.prompts.versions.retrieve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[0]
        options?: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[0]
            options?: Parameters<typeof client.v1.private.prompts.versions.retrieve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.versions.retrieve.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivatePromptsVersionsRetrieveByIdsKey() {
  return ['v1', '/v1/private/prompts/versions/retrieve-by-ids', 'POST'] as const
}

export function usePostV1PrivatePromptsVersionsRetrieveByIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>[0]
      options?: Parameters<
        (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivatePromptsVersionsRetrieveByIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']>[0]
        options?: Parameters<
          (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private.prompts.versions)['retrieve-by-ids']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts.versions['retrieve-by-ids'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsKey() {
  return ['v1', '/v1/private/prompts/versions/{versionId}/environments', 'PATCH'] as const
}

export function usePatchV1PrivatePromptsVersionsVersionIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.prompts.versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivatePromptsVersionsVersionIdEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.prompts.versions>['environments']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.prompts
          .versions(params)
          .environments.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdActivitiesKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/activities', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['activities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['activities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateReportFailuresKey(
  options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/report-failures', keyArgs] as const
}

export function useGetV1PrivateReportFailures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateReportFailuresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['report-failures'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateReportFailures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.private)['report-failures']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateReportFailuresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['report-failures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['report-failures'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateReportFailuresKey() {
  return ['v1', '/v1/private/report-failures', 'POST'] as const
}

export function usePostV1PrivateReportFailures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['report-failures']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['report-failures']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateReportFailuresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['report-failures']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['report-failures']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['report-failures']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['report-failures']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['report-failures']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['report-failures'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateProjectsProjectIdReportsReportIdCompleteKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/{reportId}/complete', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.projects>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsProjectIdReportsReportIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']>['complete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.projects>['reports']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.private.projects>['reports']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .reports(params2)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateProjectsProjectIdReportsGenerateKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/generate', 'POST'] as const
}

export function usePostV1PrivateProjectsProjectIdReportsGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateProjectsProjectIdReportsGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.projects>['reports']['generate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .reports.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdReportsPreferencesKey(
  params: Parameters<typeof client.v1.private.projects>[0],
) {
  return ['v1', '/v1/private/projects/{projectId}/reports/preferences', params] as const
}

export function useGetV1PrivateProjectsProjectIdReportsPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdReportsPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .reports.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdReportsPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdReportsPreferencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .projects(params)
          .reports.preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateProjectsProjectIdReportsPreferencesKey() {
  return ['v1', '/v1/private/projects/{projectId}/reports/preferences', 'PUT'] as const
}

export function usePutV1PrivateProjectsProjectIdReportsPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateProjectsProjectIdReportsPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.projects>['reports']['preferences']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .projects(params)
          .reports.preferences.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateProjectsProjectIdReportsKey(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/projects/{projectId}/reports', params, keyArgs] as const
}

export function useGetV1PrivateProjectsProjectIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateProjectsProjectIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.projects>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateProjectsProjectIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.projects>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.projects(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateRetentionRulesKey(
  options?: Parameters<typeof client.v1.private.retention.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/retention/rules', keyArgs] as const
}

export function useGetV1PrivateRetentionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.retention.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateRetentionRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.retention.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateRetentionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.retention.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateRetentionRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.retention.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.retention.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateRetentionRulesKey() {
  return ['v1', '/v1/private/retention/rules', 'POST'] as const
}

export function usePostV1PrivateRetentionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.retention.rules.post>[0]
      options?: Parameters<typeof client.v1.private.retention.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateRetentionRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.retention.rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.retention.rules.post>[0]
        options?: Parameters<typeof client.v1.private.retention.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.retention.rules.post>[0]
            options?: Parameters<typeof client.v1.private.retention.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.retention.rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateRetentionRulesRuleIdKey(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
) {
  return ['v1', '/v1/private/retention/rules/{ruleId}', params] as const
}

export function useGetV1PrivateRetentionRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateRetentionRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.retention.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateRetentionRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateRetentionRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.retention.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateRetentionRulesRuleIdKey() {
  return ['v1', '/v1/private/retention/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteV1PrivateRetentionRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.retention.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateRetentionRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.retention.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.retention.rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.retention
          .rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTogglesKey() {
  return ['v1', '/v1/private/toggles'] as const
}

export function useGetV1PrivateToggles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.toggles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.toggles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PrivateTogglesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.toggles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateToggles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.toggles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.toggles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PrivateTogglesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.toggles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.toggles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateSpansIdCommentsKey() {
  return ['v1', '/v1/private/spans/{id}/comments', 'POST'] as const
}

export function usePostV1PrivateSpansIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.spans>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .spans(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateSpansIdFeedbackScoresKey() {
  return ['v1', '/v1/private/spans/{id}/feedback-scores', 'PUT'] as const
}

export function usePutV1PrivateSpansIdFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateSpansIdFeedbackScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.spans>['feedback-scores']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .spans(params)
          ['feedback-scores'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateSpansBatchKey() {
  return ['v1', '/v1/private/spans/batch', 'POST'] as const
}

export function usePostV1PrivateSpansBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.spans.batch.post>[0]
      options?: Parameters<typeof client.v1.private.spans.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.spans.batch.post>[0]
        options?: Parameters<typeof client.v1.private.spans.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.spans.batch.post>[0]
            options?: Parameters<typeof client.v1.private.spans.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateSpansBatchKey() {
  return ['v1', '/v1/private/spans/batch', 'PATCH'] as const
}

export function usePatchV1PrivateSpansBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.spans.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.spans.batch.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateSpansBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.batch.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.spans.batch.patch>[0]
        options?: Parameters<typeof client.v1.private.spans.batch.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.spans.batch.patch>[0]
            options?: Parameters<typeof client.v1.private.spans.batch.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans.batch.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateSpansKey(
  options?: Parameters<typeof client.v1.private.spans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans', keyArgs] as const
}

export function useGetV1PrivateSpans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.spans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateSpansKey() {
  return ['v1', '/v1/private/spans', 'POST'] as const
}

export function usePostV1PrivateSpans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.spans.post>[0]
      options?: Parameters<typeof client.v1.private.spans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.spans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.spans.post>[0]
        options?: Parameters<typeof client.v1.private.spans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.spans.post>[0]
            options?: Parameters<typeof client.v1.private.spans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateSpansIdKey(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/{id}', params, keyArgs] as const
}

export function useGetV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.spans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateSpansIdKey() {
  return ['v1', '/v1/private/spans/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateSpansIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.spans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateSpansIdKey() {
  return ['v1', '/v1/private/spans/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateSpansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateSpansIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.spans>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateSpansCommentsDeleteKey() {
  return ['v1', '/v1/private/spans/comments/delete', 'POST'] as const
}

export function usePostV1PrivateSpansCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.spans.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.spans.comments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansCommentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.comments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.spans.comments.delete.post>[0]
        options?: Parameters<typeof client.v1.private.spans.comments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.spans.comments.delete.post>[0]
            options?: Parameters<typeof client.v1.private.spans.comments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans.comments.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateSpansIdFeedbackScoresDeleteKey() {
  return ['v1', '/v1/private/spans/{id}/feedback-scores/delete', 'POST'] as const
}

export function usePostV1PrivateSpansIdFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansIdFeedbackScoresDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.spans>['feedback-scores']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .spans(params)
          ['feedback-scores'].delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateSpansFeedbackScoresNamesKey(
  options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/feedback-scores/names', keyArgs] as const
}

export function useGetV1PrivateSpansFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.spans['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpansFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.spans['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateSpansSpanIdCommentsCommentIdKey(
  params: Parameters<typeof client.v1.private.spans>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.spans>['comments']>[0],
) {
  return ['v1', '/v1/private/spans/{spanId}/comments/{commentId}', params, params2] as const
}

export function useGetV1PrivateSpansSpanIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansSpanIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .spans(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpansSpanIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansSpanIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.spans>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .spans(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateSpansStatsKey(
  options?: Parameters<typeof client.v1.private.spans.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/stats', keyArgs] as const
}

export function useGetV1PrivateSpansStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpansStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateSpansFeedbackScoresKey() {
  return ['v1', '/v1/private/spans/feedback-scores', 'PUT'] as const
}

export function usePutV1PrivateSpansFeedbackScores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateSpansFeedbackScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.spans)['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[0]
        options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[0]
            options?: Parameters<(typeof client.v1.private.spans)['feedback-scores']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans['feedback-scores'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateSpansSearchKey() {
  return ['v1', '/v1/private/spans/search', 'POST'] as const
}

export function usePostV1PrivateSpansSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.spans.search.post>[0]
      options?: Parameters<typeof client.v1.private.spans.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateSpansSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.spans.search.post>[0]
        options?: Parameters<typeof client.v1.private.spans.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.spans.search.post>[0]
            options?: Parameters<typeof client.v1.private.spans.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateSpansExistsKey(
  options?: Parameters<typeof client.v1.private.spans.exists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/spans/exists', keyArgs] as const
}

export function useGetV1PrivateSpansExists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.exists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.exists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateSpansExists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.spans.exists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateSpansExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.spans.exists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.spans.exists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateSpansCommentsCommentIdKey() {
  return ['v1', '/v1/private/spans/comments/{commentId}', 'PATCH'] as const
}

export function usePatchV1PrivateSpansCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.spans.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateSpansCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.spans.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.spans.comments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.spans
          .comments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTopicsKey(
  options: Parameters<typeof client.v1.private.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/topics', keyArgs] as const
}

export function useGetV1PrivateTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.topics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.topics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.private.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsIdCommentsKey() {
  return ['v1', '/v1/private/traces/threads/{id}/comments', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['comments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.traces.threads>['comments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces
          .threads(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesIdCommentsKey() {
  return ['v1', '/v1/private/traces/{id}/comments', 'POST'] as const
}

export function usePostV1PrivateTracesIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.traces>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .traces(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateTracesIdFeedbackScoresKey() {
  return ['v1', '/v1/private/traces/{id}/feedback-scores', 'PUT'] as const
}

export function usePutV1PrivateTracesIdFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateTracesIdFeedbackScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.traces>['feedback-scores']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .traces(params)
          ['feedback-scores'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesBatchKey() {
  return ['v1', '/v1/private/traces/batch', 'POST'] as const
}

export function usePostV1PrivateTracesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.batch.post>[0]
      options?: Parameters<typeof client.v1.private.traces.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.batch.post>[0]
        options?: Parameters<typeof client.v1.private.traces.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.batch.post>[0]
            options?: Parameters<typeof client.v1.private.traces.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateTracesBatchKey() {
  return ['v1', '/v1/private/traces/batch', 'PATCH'] as const
}

export function usePatchV1PrivateTracesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.traces.batch.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.batch.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.batch.patch>[0]
        options?: Parameters<typeof client.v1.private.traces.batch.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.batch.patch>[0]
            options?: Parameters<typeof client.v1.private.traces.batch.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.batch.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateTracesThreadsBatchKey() {
  return ['v1', '/v1/private/traces/threads/batch', 'PATCH'] as const
}

export function usePatchV1PrivateTracesThreadsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.batch.patch>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.batch.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesThreadsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.batch.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.batch.patch>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.batch.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.batch.patch>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.batch.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.batch.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateTracesThreadsCloseKey() {
  return ['v1', '/v1/private/traces/threads/close', 'PUT'] as const
}

export function usePutV1PrivateTracesThreadsClose<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.close.put>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.close.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateTracesThreadsCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.close.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.close.put>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.close.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.close.put>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.close.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.close.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTracesKey(
  options?: Parameters<typeof client.v1.private.traces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces', keyArgs] as const
}

export function useGetV1PrivateTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.private.traces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateTracesKey() {
  return ['v1', '/v1/private/traces', 'POST'] as const
}

export function usePostV1PrivateTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.traces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.post>[0]
      options?: Parameters<typeof client.v1.private.traces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.traces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.post>[0]
        options?: Parameters<typeof client.v1.private.traces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.post>[0]
            options?: Parameters<typeof client.v1.private.traces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTracesIdKey(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/{id}', params, keyArgs] as const
}

export function useGetV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.traces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateTracesIdKey() {
  return ['v1', '/v1/private/traces/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateTracesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.traces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateTracesIdKey() {
  return ['v1', '/v1/private/traces/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateTracesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.traces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsCommentsDeleteKey() {
  return ['v1', '/v1/private/traces/threads/comments/delete', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsCommentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.comments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.comments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.comments.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsFeedbackScoresDeleteKey() {
  return ['v1', '/v1/private/traces/threads/feedback-scores/delete', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsFeedbackScoresDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private.traces.threads)['feedback-scores']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads[
          'feedback-scores'
        ].delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesCommentsDeleteKey() {
  return ['v1', '/v1/private/traces/comments/delete', 'POST'] as const
}

export function usePostV1PrivateTracesCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.comments.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.comments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesCommentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.comments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.comments.delete.post>[0]
        options?: Parameters<typeof client.v1.private.traces.comments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.comments.delete.post>[0]
            options?: Parameters<typeof client.v1.private.traces.comments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.comments.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesIdFeedbackScoresDeleteKey() {
  return ['v1', '/v1/private/traces/{id}/feedback-scores/delete', 'POST'] as const
}

export function usePostV1PrivateTracesIdFeedbackScoresDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesIdFeedbackScoresDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.traces>['feedback-scores']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .traces(params)
          ['feedback-scores'].delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsDeleteKey() {
  return ['v1', '/v1/private/traces/threads/delete', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.delete.post>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.delete.post>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesDeleteKey() {
  return ['v1', '/v1/private/traces/delete', 'POST'] as const
}

export function usePostV1PrivateTracesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.delete.post>[0]
      options?: Parameters<typeof client.v1.private.traces.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.delete.post>[0]
        options?: Parameters<typeof client.v1.private.traces.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.delete.post>[0]
            options?: Parameters<typeof client.v1.private.traces.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTracesFeedbackScoresNamesKey(
  options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/feedback-scores/names', keyArgs] as const
}

export function useGetV1PrivateTracesFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.traces['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.traces['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateTracesThreadsFeedbackScoresNamesKey(
  options?: Parameters<
    (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads/feedback-scores/names', keyArgs] as const
}

export function useGetV1PrivateTracesThreadsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.traces.threads['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesThreadsFeedbackScoresNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsFeedbackScoresNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.private.traces.threads['feedback-scores'].names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateTracesStatsKey(
  options?: Parameters<typeof client.v1.private.traces.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/stats', keyArgs] as const
}

export function useGetV1PrivateTracesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateTracesThreadsThreadIdCommentsCommentIdKey(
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

export function useGetV1PrivateTracesThreadsThreadIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsThreadIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces
          .threads(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesThreadsThreadIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsThreadIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.private.traces.threads>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces
          .threads(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateTracesThreadsStatsKey(
  options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads/stats', keyArgs] as const
}

export function useGetV1PrivateTracesThreadsStats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.threads.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesThreadsStats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.threads.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.threads.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PrivateTracesTraceIdCommentsCommentIdKey(
  params: Parameters<typeof client.v1.private.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.traces>['comments']>[0],
) {
  return ['v1', '/v1/private/traces/{traceId}/comments/{commentId}', params, params2] as const
}

export function useGetV1PrivateTracesTraceIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesTraceIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .traces(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesTraceIdCommentsCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesTraceIdCommentsCommentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.traces>['comments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .traces(params)
          .comments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsRetrieveKey() {
  return ['v1', '/v1/private/traces/threads/retrieve', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsRetrieve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsRetrieveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.retrieve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.retrieve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.retrieve.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTracesThreadsKey(
  options?: Parameters<typeof client.v1.private.traces.threads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/threads', keyArgs] as const
}

export function useGetV1PrivateTracesThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.threads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.threads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.threads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateTracesThreadsOpenKey() {
  return ['v1', '/v1/private/traces/threads/open', 'PUT'] as const
}

export function usePutV1PrivateTracesThreadsOpen<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.open.put>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.open.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateTracesThreadsOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.open.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.open.put>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.open.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.open.put>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.open.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.open.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateTracesThreadsFeedbackScoresKey() {
  return ['v1', '/v1/private/traces/threads/feedback-scores', 'PUT'] as const
}

export function usePutV1PrivateTracesThreadsFeedbackScores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateTracesThreadsFeedbackScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[0]
        options?: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.traces.threads)['feedback-scores']['put']>[0]
            options?: Parameters<
              (typeof client.v1.private.traces.threads)['feedback-scores']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads['feedback-scores'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateTracesFeedbackScoresKey() {
  return ['v1', '/v1/private/traces/feedback-scores', 'PUT'] as const
}

export function usePutV1PrivateTracesFeedbackScores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[0]
      options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateTracesFeedbackScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.traces)['feedback-scores']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[0]
        options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[0]
            options?: Parameters<(typeof client.v1.private.traces)['feedback-scores']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces['feedback-scores'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesThreadsSearchKey() {
  return ['v1', '/v1/private/traces/threads/search', 'POST'] as const
}

export function usePostV1PrivateTracesThreadsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.threads.search.post>[0]
      options?: Parameters<typeof client.v1.private.traces.threads.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesThreadsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.threads.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.threads.search.post>[0]
        options?: Parameters<typeof client.v1.private.traces.threads.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.threads.search.post>[0]
            options?: Parameters<typeof client.v1.private.traces.threads.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads.search.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateTracesSearchKey() {
  return ['v1', '/v1/private/traces/search', 'POST'] as const
}

export function usePostV1PrivateTracesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.traces.search.post>[0]
      options?: Parameters<typeof client.v1.private.traces.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateTracesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.traces.search.post>[0]
        options?: Parameters<typeof client.v1.private.traces.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.traces.search.post>[0]
            options?: Parameters<typeof client.v1.private.traces.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateTracesExistsKey(
  options?: Parameters<typeof client.v1.private.traces.exists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/traces/exists', keyArgs] as const
}

export function useGetV1PrivateTracesExists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.exists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.exists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateTracesExists<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.traces.exists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateTracesExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.traces.exists.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.traces.exists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1PrivateTracesThreadsThreadModelIdKey() {
  return ['v1', '/v1/private/traces/threads/{threadModelId}', 'PATCH'] as const
}

export function usePatchV1PrivateTracesThreadsThreadModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesThreadsThreadModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.traces.threads>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces
          .threads(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateTracesThreadsCommentsCommentIdKey() {
  return ['v1', '/v1/private/traces/threads/comments/{commentId}', 'PATCH'] as const
}

export function usePatchV1PrivateTracesThreadsCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.threads.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces.threads.comments>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesThreadsCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.threads.comments>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.private.traces.threads.comments>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.private.traces.threads.comments>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.private.traces.threads.comments>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces.threads
          .comments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateTracesCommentsCommentIdKey() {
  return ['v1', '/v1/private/traces/comments/{commentId}', 'PATCH'] as const
}

export function usePatchV1PrivateTracesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.traces.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateTracesCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.traces.comments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.traces.comments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.traces
          .comments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateViewsKey() {
  return ['v1', '/v1/private/views', 'POST'] as const
}

export function usePostV1PrivateViews<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private.views.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private.views.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.views.post>[0]
      options?: Parameters<typeof client.v1.private.views.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateViewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private.views.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.views.post>[0]
        options?: Parameters<typeof client.v1.private.views.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.views.post>[0]
            options?: Parameters<typeof client.v1.private.views.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.views.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateViewsIdVersionsKey(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/private/views/{id}/versions', params, keyArgs] as const
}

export function useGetV1PrivateViewsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.views(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateViewsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.views(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateViewsIdVersionsKey() {
  return ['v1', '/v1/private/views/{id}/versions', 'POST'] as const
}

export function usePostV1PrivateViewsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateViewsIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.views>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .views(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateViewsIdKey(params: Parameters<typeof client.v1.private.views>[0]) {
  return ['v1', '/v1/private/views/{id}', params] as const
}

export function useGetV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.views>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.views(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.private.views>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.views(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateViewsIdKey() {
  return ['v1', '/v1/private/views/{id}', 'DELETE'] as const
}

export function useDeleteV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateViewsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.views>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.views(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PrivateViewsIdKey() {
  return ['v1', '/v1/private/views/{id}', 'PATCH'] as const
}

export function usePatchV1PrivateViewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PrivateViewsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.views>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.views(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateViewsIdVersionsVersionKey(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
) {
  return ['v1', '/v1/private/views/{id}/versions/{version}', params, params2] as const
}

export function useGetV1PrivateViewsIdVersionsVersion<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdVersionsVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .views(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateViewsIdVersionsVersion<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateViewsIdVersionsVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private
          .views(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PrivateViewsIdVersionsVersionKey() {
  return ['v1', '/v1/private/views/{id}/versions/{version}', 'DELETE'] as const
}

export function useDeleteV1PrivateViewsIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  params2: Parameters<ReturnType<typeof client.v1.private.views>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateViewsIdVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.private.views>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .views(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1PrivateViewsIdCurrentKey() {
  return ['v1', '/v1/private/views/{id}/current', 'PUT'] as const
}

export function usePutV1PrivateViewsIdCurrent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.private.views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateViewsIdCurrentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.private.views>['current']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.private.views>['current']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private
          .views(params)
          .current.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateWelcomeWizardKey() {
  return ['v1', '/v1/private/welcome-wizard'] as const
}

export function useGetV1PrivateWelcomeWizard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['welcome-wizard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWelcomeWizardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['welcome-wizard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateWelcomeWizard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['welcome-wizard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWelcomeWizardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['welcome-wizard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateWelcomeWizardKey() {
  return ['v1', '/v1/private/welcome-wizard', 'POST'] as const
}

export function usePostV1PrivateWelcomeWizard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[0]
      options?: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWelcomeWizardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['welcome-wizard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[0]
        options?: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[0]
            options?: Parameters<(typeof client.v1.private)['welcome-wizard']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private['welcome-wizard'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateWorkspacePermissionsKey() {
  return ['v1', '/v1/private/workspace-permissions'] as const
}

export function useGetV1PrivateWorkspacePermissions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['workspace-permissions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWorkspacePermissionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['workspace-permissions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateWorkspacePermissions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.private)['workspace-permissions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWorkspacePermissionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private)['workspace-permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private['workspace-permissions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesCostsSummariesKey() {
  return ['v1', '/v1/private/workspaces/costs/summaries', 'POST'] as const
}

export function usePostV1PrivateWorkspacesCostsSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesCostsSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.costs.summaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[0]
        options?: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[0]
            options?: Parameters<typeof client.v1.private.workspaces.costs.summaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.costs.summaries.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PrivateWorkspacesConfigurationsKey() {
  return ['v1', '/v1/private/workspaces/configurations'] as const
}

export function useGetV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.workspaces.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWorkspacesConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.workspaces.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.private.workspaces.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PrivateWorkspacesConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.private.workspaces.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PrivateWorkspacesConfigurationsKey() {
  return ['v1', '/v1/private/workspaces/configurations', 'PUT'] as const
}

export function usePutV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.configurations.put>[0]
      options?: Parameters<typeof client.v1.private.workspaces.configurations.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PrivateWorkspacesConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.configurations.put>[0]
        options?: Parameters<typeof client.v1.private.workspaces.configurations.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.configurations.put>[0]
            options?: Parameters<typeof client.v1.private.workspaces.configurations.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.configurations.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PrivateWorkspacesConfigurationsKey() {
  return ['v1', '/v1/private/workspaces/configurations', 'DELETE'] as const
}

export function useDeleteV1PrivateWorkspacesConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[0]
      options?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PrivateWorkspacesConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.configurations.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[0]
        options?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[0]
            options?: Parameters<typeof client.v1.private.workspaces.configurations.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.configurations.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesCostsKey() {
  return ['v1', '/v1/private/workspaces/costs', 'POST'] as const
}

export function usePostV1PrivateWorkspacesCosts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.costs.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.costs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesCostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.costs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.costs.post>[0]
        options?: Parameters<typeof client.v1.private.workspaces.costs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.costs.post>[0]
            options?: Parameters<typeof client.v1.private.workspaces.costs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.costs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesMetricsKey() {
  return ['v1', '/v1/private/workspaces/metrics', 'POST'] as const
}

export function usePostV1PrivateWorkspacesMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.metrics.post>[0]
        options?: Parameters<typeof client.v1.private.workspaces.metrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.metrics.post>[0]
            options?: Parameters<typeof client.v1.private.workspaces.metrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.metrics.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesMetricsSpansKey() {
  return ['v1', '/v1/private/workspaces/metrics/spans', 'POST'] as const
}

export function usePostV1PrivateWorkspacesMetricsSpans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesMetricsSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.spans.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[0]
        options?: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[0]
            options?: Parameters<typeof client.v1.private.workspaces.metrics.spans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.metrics.spans.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesTokenUsageNamesKey() {
  return ['v1', '/v1/private/workspaces/token-usage/names', 'POST'] as const
}

export function usePostV1PrivateWorkspacesTokenUsageNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[0]
      options?: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesTokenUsageNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.private.workspaces)['token-usage']['names']['post']>[0]
        options?: Parameters<
          (typeof client.v1.private.workspaces)['token-usage']['names']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v1.private.workspaces)['token-usage']['names']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.private.workspaces)['token-usage']['names']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces['token-usage'].names.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateWorkspacesMetricsSummariesKey() {
  return ['v1', '/v1/private/workspaces/metrics/summaries', 'POST'] as const
}

export function usePostV1PrivateWorkspacesMetricsSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[0]
      options?: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateWorkspacesMetricsSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private.workspaces.metrics.summaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[0]
        options?: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[0]
            options?: Parameters<typeof client.v1.private.workspaces.metrics.summaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private.workspaces.metrics.summaries.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SessionRedirectDatasetsKey(
  options: Parameters<typeof client.v1.session.redirect.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/datasets', keyArgs] as const
}

export function useGetV1SessionRedirectDatasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SessionRedirectDatasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SessionRedirectExperimentsKey(
  options: Parameters<typeof client.v1.session.redirect.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/experiments', keyArgs] as const
}

export function useGetV1SessionRedirectExperiments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SessionRedirectExperiments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.experiments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectExperimentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.experiments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SessionRedirectOptimizationsKey(
  options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/optimizations', keyArgs] as const
}

export function useGetV1SessionRedirectOptimizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SessionRedirectOptimizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SessionRedirectProjectsKey(
  options: Parameters<typeof client.v1.session.redirect.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/session/redirect/projects', keyArgs] as const
}

export function useGetV1SessionRedirectProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SessionRedirectProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.session.redirect.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionRedirectProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.session.redirect.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.session.redirect.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIsAlivePingKey() {
  return ['is-alive', '/is-alive/ping'] as const
}

export function useGetIsAlivePing<
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['is-alive']['ping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIsAlivePingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['is-alive'].ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIsAlivePing<
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['is-alive']['ping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIsAlivePingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['is-alive']['ping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['is-alive'].ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIsAliveVerKey() {
  return ['is-alive', '/is-alive/ver'] as const
}

export function useGetIsAliveVer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['is-alive']['ver']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIsAliveVerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['is-alive'].ver.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIsAliveVer<
  TError = Exclude<Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['is-alive']['ver']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIsAliveVerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['is-alive']['ver']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['is-alive'].ver.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
