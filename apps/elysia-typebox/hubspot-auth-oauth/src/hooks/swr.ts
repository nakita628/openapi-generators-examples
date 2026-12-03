import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPostOauth202609TokenKey() {
  return ['oauth', '/oauth/2026-09/token', 'POST'] as const
}

export function usePostOauth202609Token<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth202609TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[0]
        options?: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth['2026-09'].token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth202609TokenIntrospectKey() {
  return ['oauth', '/oauth/2026-09/token/introspect', 'POST'] as const
}

export function usePostOauth202609TokenIntrospect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth202609TokenIntrospectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['introspect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[0]
        options?: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['introspect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth['2026-09'].token.introspect.post(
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

export function getPostOauth202609TokenRevokeKey() {
  return ['oauth', '/oauth/2026-09/token/revoke', 'POST'] as const
}

export function usePostOauth202609TokenRevoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[0]
      options?: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth202609TokenRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth)['2026-09']['token']['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[0]
        options?: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[0]
            options?: Parameters<(typeof client.oauth)['2026-09']['token']['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth['2026-09'].token.revoke.post(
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
