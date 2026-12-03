import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostOauth2V3TokenKey() {
  return ['oauth2', '/oauth2/v3/token', 'POST'] as const
}

export function usePostOauth2V3Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.v3.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth2.v3.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth2.v3.token.post>[0]
      options?: Parameters<typeof client.oauth2.v3.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2V3TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth2.v3.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth2.v3.token.post>[0]
        options?: Parameters<typeof client.oauth2.v3.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth2.v3.token.post>[0]
            options?: Parameters<typeof client.oauth2.v3.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2.v3.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2V21TokensKidKey(
  options: Parameters<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/v2.1/tokens/kid', keyArgs] as const
}

export function useGetOauth2V21TokensKid<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2V21TokensKidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['v2.1'].tokens.kid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2V21TokensKid<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2V21TokensKidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['tokens']['kid']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['v2.1'].tokens.kid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2V21TokenKey() {
  return ['oauth2', '/oauth2/v2.1/token', 'POST'] as const
}

export function usePostOauth2V21Token<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2V21TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['v2.1']['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['v2.1'].token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2V21VerifyKey(
  options: Parameters<(typeof client.oauth2)['v2.1']['verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/v2.1/verify', keyArgs] as const
}

export function useGetOauth2V21Verify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['v2.1']['verify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2V21VerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['v2.1'].verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2V21Verify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['v2.1']['verify']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2V21VerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['v2.1'].verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2V21RevokeKey() {
  return ['oauth2', '/oauth2/v2.1/revoke', 'POST'] as const
}

export function usePostOauth2V21Revoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['v2.1']['revoke']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['v2.1']['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2V21RevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['v2.1']['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['v2.1']['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['v2.1'].revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OauthAccessTokenKey() {
  return ['v2', '/v2/oauth/accessToken', 'POST'] as const
}

export function usePostV2OauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.accessToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.oauth.accessToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.oauth.accessToken.post>[0]
      options?: Parameters<typeof client.v2.oauth.accessToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.oauth.accessToken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.oauth.accessToken.post>[0]
        options?: Parameters<typeof client.v2.oauth.accessToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.oauth.accessToken.post>[0]
            options?: Parameters<typeof client.v2.oauth.accessToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth.accessToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OauthVerifyKey() {
  return ['v2', '/v2/oauth/verify', 'POST'] as const
}

export function usePostV2OauthVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.oauth.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.oauth.verify.post>[0]
      options?: Parameters<typeof client.v2.oauth.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.oauth.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.oauth.verify.post>[0]
        options?: Parameters<typeof client.v2.oauth.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.oauth.verify.post>[0]
            options?: Parameters<typeof client.v2.oauth.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2OauthRevokeKey() {
  return ['v2', '/v2/oauth/revoke', 'POST'] as const
}

export function usePostV2OauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.oauth.revoke.post>[0]
      options?: Parameters<typeof client.v2.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2OauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.oauth.revoke.post>[0]
        options?: Parameters<typeof client.v2.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.oauth.revoke.post>[0]
            options?: Parameters<typeof client.v2.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
