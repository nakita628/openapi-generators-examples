import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAvatarsKey() {
  return ['avatars'] as const
}

export function getDatabasesKey() {
  return ['databases'] as const
}

export function getFunctionsKey() {
  return ['functions'] as const
}

export function getGraphqlKey() {
  return ['graphql'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getLocaleKey() {
  return ['locale'] as const
}

export function getMessagingKey() {
  return ['messaging'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getStorageKey() {
  return ['storage'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getGetAccountKey() {
  return ['account', '/account'] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountKey() {
  return ['account', '/account', 'POST'] as const
}

export function usePostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.post>[0]
        options?: Parameters<typeof client.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountEmailKey() {
  return ['account', '/account/email', 'PATCH'] as const
}

export function usePatchAccountEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.email.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.email.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.email.patch>[0]
      options?: Parameters<typeof client.account.email.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.email.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.email.patch>[0]
        options?: Parameters<typeof client.account.email.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.email.patch>[0]
            options?: Parameters<typeof client.account.email.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.email.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdentitiesKey(
  options?: Parameters<typeof client.account.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/identities', keyArgs] as const
}

export function useGetAccountIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.account.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.account.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountIdentitiesIdentityIdKey() {
  return ['account', '/account/identities/{identityId}', 'DELETE'] as const
}

export function useDeleteAccountIdentitiesIdentityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.identities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdentitiesIdentityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.identities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.identities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .identities(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountJwtsKey() {
  return ['account', '/account/jwts', 'POST'] as const
}

export function usePostAccountJwts<
  TError = Exclude<Awaited<ReturnType<typeof client.account.jwts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.jwts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.jwts.post>[0]
      options?: Parameters<typeof client.account.jwts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountJwtsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.jwts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.jwts.post>[0]
        options?: Parameters<typeof client.account.jwts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.jwts.post>[0]
            options?: Parameters<typeof client.account.jwts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.jwts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountLogsKey(options?: Parameters<typeof client.account.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/logs', keyArgs] as const
}

export function useGetAccountLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountMfaKey() {
  return ['account', '/account/mfa', 'PATCH'] as const
}

export function usePatchAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.mfa.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.mfa.patch>[0]
      options?: Parameters<typeof client.account.mfa.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountMfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.mfa.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.mfa.patch>[0]
        options?: Parameters<typeof client.account.mfa.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.mfa.patch>[0]
            options?: Parameters<typeof client.account.mfa.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountMfaAuthenticatorsTypeKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'PUT'] as const
}

export function usePutAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountMfaAuthenticatorsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa
          .authenticators(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountMfaAuthenticatorsTypeKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'POST'] as const
}

export function usePostAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountMfaAuthenticatorsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa
          .authenticators(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountMfaAuthenticatorsTypeKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'DELETE'] as const
}

export function useDeleteAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountMfaAuthenticatorsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa
          .authenticators(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountMfaChallengeKey() {
  return ['account', '/account/mfa/challenge', 'PUT'] as const
}

export function usePutAccountMfaChallenge<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.mfa.challenge.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.mfa.challenge.put>[0]
      options?: Parameters<typeof client.account.mfa.challenge.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountMfaChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.mfa.challenge.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.mfa.challenge.put>[0]
        options?: Parameters<typeof client.account.mfa.challenge.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.mfa.challenge.put>[0]
            options?: Parameters<typeof client.account.mfa.challenge.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa.challenge.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountMfaChallengeKey() {
  return ['account', '/account/mfa/challenge', 'POST'] as const
}

export function usePostAccountMfaChallenge<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.mfa.challenge.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.mfa.challenge.post>[0]
      options?: Parameters<typeof client.account.mfa.challenge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountMfaChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.mfa.challenge.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.mfa.challenge.post>[0]
        options?: Parameters<typeof client.account.mfa.challenge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.mfa.challenge.post>[0]
            options?: Parameters<typeof client.account.mfa.challenge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa.challenge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountMfaFactorsKey() {
  return ['account', '/account/mfa/factors'] as const
}

export function useGetAccountMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.factors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.mfa.factors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.mfa.factors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountMfaFactorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.mfa.factors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.factors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.mfa.factors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.mfa.factors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountMfaFactorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.mfa.factors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountMfaRecoveryCodesKey() {
  return ['account', '/account/mfa/recovery-codes'] as const
}

export function useGetAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountMfaRecoveryCodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.mfa['recovery-codes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountMfaRecoveryCodesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.mfa['recovery-codes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountMfaRecoveryCodesKey() {
  return ['account', '/account/mfa/recovery-codes', 'POST'] as const
}

export function usePostAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountMfaRecoveryCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[0]
        options?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[0]
            options?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa['recovery-codes'].post(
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

export function getPatchAccountMfaRecoveryCodesKey() {
  return ['account', '/account/mfa/recovery-codes', 'PATCH'] as const
}

export function usePatchAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[0]
      options?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountMfaRecoveryCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[0]
        options?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[0]
            options?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.mfa['recovery-codes'].patch(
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

export function getPatchAccountNameKey() {
  return ['account', '/account/name', 'PATCH'] as const
}

export function usePatchAccountName<
  TError = Exclude<Awaited<ReturnType<typeof client.account.name.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.name.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.name.patch>[0]
      options?: Parameters<typeof client.account.name.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.name.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.name.patch>[0]
        options?: Parameters<typeof client.account.name.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.name.patch>[0]
            options?: Parameters<typeof client.account.name.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.name.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountPasswordKey() {
  return ['account', '/account/password', 'PATCH'] as const
}

export function usePatchAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.password.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.password.patch>[0]
      options?: Parameters<typeof client.account.password.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.password.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.password.patch>[0]
        options?: Parameters<typeof client.account.password.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.password.patch>[0]
            options?: Parameters<typeof client.account.password.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.password.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountPhoneKey() {
  return ['account', '/account/phone', 'PATCH'] as const
}

export function usePatchAccountPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.phone.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.phone.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.phone.patch>[0]
      options?: Parameters<typeof client.account.phone.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.phone.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.phone.patch>[0]
        options?: Parameters<typeof client.account.phone.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.phone.patch>[0]
            options?: Parameters<typeof client.account.phone.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.phone.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountPrefsKey() {
  return ['account', '/account/prefs'] as const
}

export function useGetAccountPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.prefs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountPrefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.prefs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountPrefsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAccountPrefsKey() {
  return ['account', '/account/prefs', 'PATCH'] as const
}

export function usePatchAccountPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.prefs.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.prefs.patch>[0]
      options?: Parameters<typeof client.account.prefs.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountPrefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.prefs.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.prefs.patch>[0]
        options?: Parameters<typeof client.account.prefs.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.prefs.patch>[0]
            options?: Parameters<typeof client.account.prefs.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.prefs.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountRecoveryKey() {
  return ['account', '/account/recovery', 'PUT'] as const
}

export function usePutAccountRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.recovery.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.recovery.put>[0]
      options?: Parameters<typeof client.account.recovery.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountRecoveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.recovery.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.recovery.put>[0]
        options?: Parameters<typeof client.account.recovery.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.recovery.put>[0]
            options?: Parameters<typeof client.account.recovery.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.recovery.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountRecoveryKey() {
  return ['account', '/account/recovery', 'POST'] as const
}

export function usePostAccountRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.recovery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.recovery.post>[0]
      options?: Parameters<typeof client.account.recovery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountRecoveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.recovery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.recovery.post>[0]
        options?: Parameters<typeof client.account.recovery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.recovery.post>[0]
            options?: Parameters<typeof client.account.recovery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.recovery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountSessionsKey() {
  return ['account', '/account/sessions'] as const
}

export function useGetAccountSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountSessionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountSessionsKey() {
  return ['account', '/account/sessions', 'DELETE'] as const
}

export function useDeleteAccountSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.sessions.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.sessions.delete>[0]
      options?: Parameters<typeof client.account.sessions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.sessions.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.sessions.delete>[0]
        options?: Parameters<typeof client.account.sessions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.sessions.delete>[0]
            options?: Parameters<typeof client.account.sessions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountSessionsAnonymousKey() {
  return ['account', '/account/sessions/anonymous', 'POST'] as const
}

export function usePostAccountSessionsAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.sessions.anonymous.post>[0]
      options?: Parameters<typeof client.account.sessions.anonymous.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountSessionsAnonymousKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.sessions.anonymous.post>[0]
        options?: Parameters<typeof client.account.sessions.anonymous.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.sessions.anonymous.post>[0]
            options?: Parameters<typeof client.account.sessions.anonymous.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions.anonymous.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountSessionsEmailKey() {
  return ['account', '/account/sessions/email', 'POST'] as const
}

export function usePostAccountSessionsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.email.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.sessions.email.post>[0]
      options?: Parameters<typeof client.account.sessions.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountSessionsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.sessions.email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.sessions.email.post>[0]
        options?: Parameters<typeof client.account.sessions.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.sessions.email.post>[0]
            options?: Parameters<typeof client.account.sessions.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountSessionsMagicUrlKey() {
  return ['account', '/account/sessions/magic-url', 'PUT'] as const
}

export function usePutAccountSessionsMagicUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.account.sessions)['magic-url']['put']>[0]
      options?: Parameters<(typeof client.account.sessions)['magic-url']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountSessionsMagicUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.account.sessions)['magic-url']['put']>[0]
        options?: Parameters<(typeof client.account.sessions)['magic-url']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.account.sessions)['magic-url']['put']>[0]
            options?: Parameters<(typeof client.account.sessions)['magic-url']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions['magic-url'].put(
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

export function getPutAccountSessionsPhoneKey() {
  return ['account', '/account/sessions/phone', 'PUT'] as const
}

export function usePutAccountSessionsPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.phone.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.sessions.phone.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.sessions.phone.put>[0]
      options?: Parameters<typeof client.account.sessions.phone.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountSessionsPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.sessions.phone.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.sessions.phone.put>[0]
        options?: Parameters<typeof client.account.sessions.phone.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.sessions.phone.put>[0]
            options?: Parameters<typeof client.account.sessions.phone.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions.phone.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountSessionsTokenKey() {
  return ['account', '/account/sessions/token', 'POST'] as const
}

export function usePostAccountSessionsToken<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.sessions.token.post>[0]
      options?: Parameters<typeof client.account.sessions.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountSessionsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.sessions.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.sessions.token.post>[0]
        options?: Parameters<typeof client.account.sessions.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.sessions.token.post>[0]
            options?: Parameters<typeof client.account.sessions.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountSessionsSessionIdKey(
  params: Parameters<typeof client.account.sessions>[0],
) {
  return ['account', '/account/sessions/{sessionId}', params] as const
}

export function useGetAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountSessionsSessionIdKey() {
  return ['account', '/account/sessions/{sessionId}', 'DELETE'] as const
}

export function useDeleteAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountSessionsSessionIdKey() {
  return ['account', '/account/sessions/{sessionId}', 'PATCH'] as const
}

export function usePatchAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.sessions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountStatusKey() {
  return ['account', '/account/status', 'PATCH'] as const
}

export function usePatchAccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.status.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.status.patch>[0]
      options?: Parameters<typeof client.account.status.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.status.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.status.patch>[0]
        options?: Parameters<typeof client.account.status.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.status.patch>[0]
            options?: Parameters<typeof client.account.status.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountTokensEmailKey() {
  return ['account', '/account/tokens/email', 'POST'] as const
}

export function usePostAccountTokensEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.tokens.email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.tokens.email.post>[0]
      options?: Parameters<typeof client.account.tokens.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTokensEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.tokens.email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.tokens.email.post>[0]
        options?: Parameters<typeof client.account.tokens.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.tokens.email.post>[0]
            options?: Parameters<typeof client.account.tokens.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.tokens.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountTokensMagicUrlKey() {
  return ['account', '/account/tokens/magic-url', 'POST'] as const
}

export function usePostAccountTokensMagicUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.account.tokens)['magic-url']['post']>[0]
      options?: Parameters<(typeof client.account.tokens)['magic-url']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTokensMagicUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.account.tokens)['magic-url']['post']>[0]
        options?: Parameters<(typeof client.account.tokens)['magic-url']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.account.tokens)['magic-url']['post']>[0]
            options?: Parameters<(typeof client.account.tokens)['magic-url']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.tokens['magic-url'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountTokensOauth2ProviderKey(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/tokens/oauth2/{provider}', params, keyArgs] as const
}

export function useGetAccountTokensOauth2Provider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTokensOauth2ProviderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.tokens.oauth2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountTokensOauth2Provider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountTokensOauth2ProviderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.tokens.oauth2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountTokensPhoneKey() {
  return ['account', '/account/tokens/phone', 'POST'] as const
}

export function usePostAccountTokensPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.phone.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.tokens.phone.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.tokens.phone.post>[0]
      options?: Parameters<typeof client.account.tokens.phone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountTokensPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.tokens.phone.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.tokens.phone.post>[0]
        options?: Parameters<typeof client.account.tokens.phone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.tokens.phone.post>[0]
            options?: Parameters<typeof client.account.tokens.phone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.tokens.phone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountVerificationKey() {
  return ['account', '/account/verification', 'PUT'] as const
}

export function usePutAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.verification.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.verification.put>[0]
      options?: Parameters<typeof client.account.verification.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.verification.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.verification.put>[0]
        options?: Parameters<typeof client.account.verification.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.verification.put>[0]
            options?: Parameters<typeof client.account.verification.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountVerificationKey() {
  return ['account', '/account/verification', 'POST'] as const
}

export function usePostAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.verification.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.verification.post>[0]
      options?: Parameters<typeof client.account.verification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.verification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.verification.post>[0]
        options?: Parameters<typeof client.account.verification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.verification.post>[0]
            options?: Parameters<typeof client.account.verification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountVerificationPhoneKey() {
  return ['account', '/account/verification/phone', 'PUT'] as const
}

export function usePutAccountVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.verification.phone.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.verification.phone.put>[0]
      options?: Parameters<typeof client.account.verification.phone.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountVerificationPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.verification.phone.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.verification.phone.put>[0]
        options?: Parameters<typeof client.account.verification.phone.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.verification.phone.put>[0]
            options?: Parameters<typeof client.account.verification.phone.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verification.phone.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountVerificationPhoneKey() {
  return ['account', '/account/verification/phone', 'POST'] as const
}

export function usePostAccountVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.verification.phone.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.verification.phone.post>[0]
      options?: Parameters<typeof client.account.verification.phone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountVerificationPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.verification.phone.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.verification.phone.post>[0]
        options?: Parameters<typeof client.account.verification.phone.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.verification.phone.post>[0]
            options?: Parameters<typeof client.account.verification.phone.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.verification.phone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAvatarsBrowsersCodeKey(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/browsers/{code}', params, keyArgs] as const
}

export function useGetAvatarsBrowsersCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsBrowsersCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.browsers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsBrowsersCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsBrowsersCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.browsers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsCreditCardsCodeKey(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/credit-cards/{code}', params, keyArgs] as const
}

export function useGetAvatarsCreditCardsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsCreditCardsCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars['credit-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsCreditCardsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsCreditCardsCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars['credit-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsFaviconKey(options: Parameters<typeof client.avatars.favicon.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/favicon', keyArgs] as const
}

export function useGetAvatarsFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.favicon.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsFaviconKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.favicon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.favicon.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsFaviconKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.favicon.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsFlagsCodeKey(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/flags/{code}', params, keyArgs] as const
}

export function useGetAvatarsFlagsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsFlagsCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.flags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsFlagsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsFlagsCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.flags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsImageKey(options: Parameters<typeof client.avatars.image.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/image', keyArgs] as const
}

export function useGetAvatarsImage<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsImage<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.image.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsImageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsInitialsKey(
  options?: Parameters<typeof client.avatars.initials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/initials', keyArgs] as const
}

export function useGetAvatarsInitials<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.avatars.initials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsInitialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.initials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsInitials<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.avatars.initials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsInitialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.initials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvatarsQrKey(options: Parameters<typeof client.avatars.qr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/qr', keyArgs] as const
}

export function useGetAvatarsQr<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.qr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsQrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarsQr<
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.avatars.qr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarsQrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatars.qr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDatabasesKey(options?: Parameters<typeof client.databases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases', keyArgs] as const
}

export function useGetDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.databases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.databases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatabasesKey() {
  return ['databases', '/databases', 'POST'] as const
}

export function usePostDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.databases.post>[0]
      options?: Parameters<typeof client.databases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.databases.post>[0]
        options?: Parameters<typeof client.databases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.databases.post>[0]
            options?: Parameters<typeof client.databases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.databases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdKey(params: Parameters<typeof client.databases>[0]) {
  return ['databases', '/databases/{databaseId}', params] as const
}

export function useGetDatabasesDatabaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.databases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.databases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatabasesDatabaseIdKey() {
  return ['databases', '/databases/{databaseId}', 'PUT'] as const
}

export function usePutDatabasesDatabaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.databases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDatabasesDatabaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.databases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.databases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.databases(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdKey() {
  return ['databases', '/databases/{databaseId}', 'DELETE'] as const
}

export function useDeleteDatabasesDatabaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatabasesDatabaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.databases(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsKey(
  params: Parameters<typeof client.databases>[0],
  options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases/{databaseId}/collections', params, keyArgs] as const
}

export function useGetDatabasesDatabaseIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.databases(params).collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsKey() {
  return ['databases', '/databases/{databaseId}/collections', 'POST'] as const
}

export function usePostDatabasesDatabaseIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.databases>['collections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['collections']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.databases>['collections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.databases>['collections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.databases>['collections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['collections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}',
    params,
    params2,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdKey() {
  return ['databases', '/databases/{databaseId}/collections/{collectionId}', 'PUT'] as const
}

export function usePutDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDatabasesDatabaseIdCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['put']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdKey() {
  return ['databases', '/databases/{databaseId}/collections/{collectionId}', 'DELETE'] as const
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatabasesDatabaseIdCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKey(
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKey(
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/boolean',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['boolean']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['boolean']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['boolean']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['boolean']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['boolean']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['boolean']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['boolean']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.boolean.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/boolean/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['boolean']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['boolean']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.boolean(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/datetime',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['datetime']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['datetime']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['datetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['datetime']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['datetime']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['datetime']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['datetime']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.datetime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/datetime/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['datetime']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['datetime']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.datetime(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/email',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['email']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['email']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['email']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['email']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['email']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['email']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['email']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['email']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['email']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/email/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['email']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['email']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.email(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/enum',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['enum']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['enum']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['enum']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['enum']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['enum']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['enum']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['enum']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['enum']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.enum.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/enum/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
          >['patch']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.enum(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/float',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['float']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['float']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['float']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['float']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['float']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['float']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['float']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['float']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['float']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.float.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/float/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['float']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['float']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.float(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/integer',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['integer']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['integer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['integer']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['integer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['integer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['integer']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['integer']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.integer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/integer/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['integer']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['integer']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.integer(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/ip',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesIp<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['ip']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['ip']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['ip']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['ip']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.ip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/ip/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
          >['patch']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.ip(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/relationship',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['relationship']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['relationship']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['relationship']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['relationship']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['relationship']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['relationship']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['relationship']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['relationship']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['relationship']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.relationship.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/string',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['string']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['string']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['string']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['string']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['string']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['string']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['string']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['string']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['string']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.string.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/string/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
          >['patch']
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
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['string']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['string']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.string(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/url',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['url']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['url']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['url']['post']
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
                ReturnType<typeof client.databases>['collections']
              >['attributes']['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/url/{key}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
          >['patch']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes.url(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    'DELETE',
  ] as const
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}/relationship',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['relationship']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['relationship']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['relationship']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['relationship']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['relationship']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['relationship']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['relationship']['patch']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['relationship']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['relationship']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .attributes(params3)
          .relationship.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey(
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey(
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'PUT',
  ] as const
}

export function usePutDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'DELETE',
  ] as const
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'PUT',
  ] as const
}

export function usePutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['patch']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/decrement',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['decrement']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['decrement']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['decrement']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['decrement']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['decrement']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['decrement']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['decrement']['patch']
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
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['decrement']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['decrement']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)(params4)
          .decrement.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/increment',
    'PATCH',
  ] as const
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['increment']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['increment']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['increment']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['increment']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['increment']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['increment']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['increment']['patch']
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
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['increment']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['increment']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .documents(params3)(params4)
          .increment.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes',
    'POST',
  ] as const
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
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
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    'DELETE',
  ] as const
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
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
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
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
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .databases(params)
          .collections(params2)
          .indexes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsKey(options?: Parameters<typeof client.functions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions', keyArgs] as const
}

export function useGetFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsKey() {
  return ['functions', '/functions', 'POST'] as const
}

export function usePostFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.functions.post>[0]
      options?: Parameters<typeof client.functions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.functions.post>[0]
        options?: Parameters<typeof client.functions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.functions.post>[0]
            options?: Parameters<typeof client.functions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsRuntimesKey() {
  return ['functions', '/functions/runtimes'] as const
}

export function useGetFunctionsRuntimes<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.runtimes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.runtimes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFunctionsRuntimesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.runtimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsRuntimes<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.runtimes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.runtimes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFunctionsRuntimesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.runtimes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFunctionsSpecificationsKey() {
  return ['functions', '/functions/specifications'] as const
}

export function useGetFunctionsSpecifications<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.specifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.functions.specifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.specifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsSpecificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.functions.specifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.specifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsSpecifications<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.specifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.functions.specifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.functions.specifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsSpecificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.functions.specifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.specifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdKey(params: Parameters<typeof client.functions>[0]) {
  return ['functions', '/functions/{functionId}', params] as const
}

export function useGetFunctionsFunctionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFunctionsFunctionIdKey() {
  return ['functions', '/functions/{functionId}', 'PUT'] as const
}

export function usePutFunctionsFunctionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFunctionsFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFunctionsFunctionIdKey() {
  return ['functions', '/functions/{functionId}', 'DELETE'] as const
}

export function useDeleteFunctionsFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFunctionsFunctionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFunctionsFunctionIdDeploymentKey() {
  return ['functions', '/functions/{functionId}/deployment', 'PATCH'] as const
}

export function usePatchFunctionsFunctionIdDeployment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFunctionsFunctionIdDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployment.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdDeploymentsKey(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/deployments', params, keyArgs] as const
}

export function useGetFunctionsFunctionIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdDeploymentsKey() {
  return ['functions', '/functions/{functionId}/deployments', 'POST'] as const
}

export function usePostFunctionsFunctionIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdDeploymentsDuplicateKey() {
  return ['functions', '/functions/{functionId}/deployments/duplicate', 'POST'] as const
}

export function usePostFunctionsFunctionIdDeploymentsDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.functions>['deployments']['duplicate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdDeploymentsDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.functions>['deployments']['duplicate']['post']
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
              ReturnType<typeof client.functions>['deployments']['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.functions>['deployments']['duplicate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments.duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdDeploymentsTemplateKey() {
  return ['functions', '/functions/{functionId}/deployments/template', 'POST'] as const
}

export function usePostFunctionsFunctionIdDeploymentsTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['template']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.functions>['deployments']['template']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdDeploymentsTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['template']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.functions>['deployments']['template']['post']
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
              ReturnType<typeof client.functions>['deployments']['template']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.functions>['deployments']['template']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdDeploymentsVcsKey() {
  return ['functions', '/functions/{functionId}/deployments/vcs', 'POST'] as const
}

export function usePostFunctionsFunctionIdDeploymentsVcs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdDeploymentsVcsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.functions>['deployments']['vcs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments.vcs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdDeploymentsDeploymentIdKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
) {
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}',
    params,
    params2,
  ] as const
}

export function useGetFunctionsFunctionIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFunctionsFunctionIdDeploymentsDeploymentIdKey() {
  return ['functions', '/functions/{functionId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function useDeleteFunctionsFunctionIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFunctionsFunctionIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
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
              ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdDeploymentsDeploymentIdDownloadKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetFunctionsFunctionIdDeploymentsDeploymentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsDeploymentIdDownloadKey(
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
            ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdDeploymentsDeploymentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdDeploymentsDeploymentIdDownloadKey(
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
            ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusKey() {
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}/status',
    'PATCH',
  ] as const
}

export function usePatchFunctionsFunctionIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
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
              ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .deployments(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdExecutionsKey(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/executions', params, keyArgs] as const
}

export function useGetFunctionsFunctionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdExecutionsKey() {
  return ['functions', '/functions/{functionId}/executions', 'POST'] as const
}

export function usePostFunctionsFunctionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['executions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['executions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['executions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['executions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['executions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['executions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .executions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdExecutionsExecutionIdKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
) {
  return ['functions', '/functions/{functionId}/executions/{executionId}', params, params2] as const
}

export function useGetFunctionsFunctionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .functions(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFunctionsFunctionIdExecutionsExecutionIdKey() {
  return ['functions', '/functions/{functionId}/executions/{executionId}', 'DELETE'] as const
}

export function useDeleteFunctionsFunctionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFunctionsFunctionIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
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
              ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .executions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdVariablesKey(
  params: Parameters<typeof client.functions>[0],
) {
  return ['functions', '/functions/{functionId}/variables', params] as const
}

export function useGetFunctionsFunctionIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsFunctionIdVariablesKey() {
  return ['functions', '/functions/{functionId}/variables', 'POST'] as const
}

export function usePostFunctionsFunctionIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['variables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsFunctionIdVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.functions>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.functions>['variables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.functions>['variables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['variables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions(params).variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsFunctionIdVariablesVariableIdKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
) {
  return ['functions', '/functions/{functionId}/variables/{variableId}', params, params2] as const
}

export function useGetFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdVariablesVariableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).variables(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsFunctionIdVariablesVariableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions(params).variables(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFunctionsFunctionIdVariablesVariableIdKey() {
  return ['functions', '/functions/{functionId}/variables/{variableId}', 'PUT'] as const
}

export function usePutFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFunctionsFunctionIdVariablesVariableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.functions>['variables']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .variables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFunctionsFunctionIdVariablesVariableIdKey() {
  return ['functions', '/functions/{functionId}/variables/{variableId}', 'DELETE'] as const
}

export function useDeleteFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFunctionsFunctionIdVariablesVariableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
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
              ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .functions(params)
          .variables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphqlKey() {
  return ['graphql', '/graphql', 'POST'] as const
}

export function usePostGraphql<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.graphql.post>[0]
      options?: Parameters<typeof client.graphql.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphqlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.graphql.post>[0]
        options?: Parameters<typeof client.graphql.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.graphql.post>[0]
            options?: Parameters<typeof client.graphql.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graphql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphqlMutationKey() {
  return ['graphql', '/graphql/mutation', 'POST'] as const
}

export function usePostGraphqlMutation<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.mutation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graphql.mutation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.graphql.mutation.post>[0]
      options?: Parameters<typeof client.graphql.mutation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphqlMutationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graphql.mutation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.graphql.mutation.post>[0]
        options?: Parameters<typeof client.graphql.mutation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.graphql.mutation.post>[0]
            options?: Parameters<typeof client.graphql.mutation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graphql.mutation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthAntiVirusKey() {
  return ['health', '/health/anti-virus'] as const
}

export function useGetHealthAntiVirus<
  TError = Exclude<Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthAntiVirusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health['anti-virus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthAntiVirus<
  TError = Exclude<Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthAntiVirusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health['anti-virus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthCacheKey() {
  return ['health', '/health/cache'] as const
}

export function useGetHealthCache<
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.cache.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthCacheKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthCache<
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.cache.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthCacheKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthCertificateKey(
  options?: Parameters<typeof client.health.certificate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/certificate', keyArgs] as const
}

export function useGetHealthCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.health.certificate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.certificate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.certificate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.health.certificate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.certificate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.certificate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthDbKey() {
  return ['health', '/health/db'] as const
}

export function useGetHealthDb<
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.db.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthDbKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.db.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthDb<
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.db.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthDbKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.db.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthPubsubKey() {
  return ['health', '/health/pubsub'] as const
}

export function useGetHealthPubsub<
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.pubsub.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthPubsubKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.pubsub.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthPubsub<
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.pubsub.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthPubsubKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.pubsub.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueBuildsKey(
  options?: Parameters<typeof client.health.queue.builds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/builds', keyArgs] as const
}

export function useGetHealthQueueBuilds<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.builds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.builds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.builds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueBuildsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.queue.builds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueBuilds<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.builds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.builds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.builds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueBuildsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.queue.builds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueCertificatesKey(
  options?: Parameters<typeof client.health.queue.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/certificates', keyArgs] as const
}

export function useGetHealthQueueCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueDatabasesKey(
  options?: Parameters<typeof client.health.queue.databases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/databases', keyArgs] as const
}

export function useGetHealthQueueDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.databases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.databases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.databases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueDatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.databases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.databases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.databases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.databases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueDatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.databases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueDeletesKey(
  options?: Parameters<typeof client.health.queue.deletes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/deletes', keyArgs] as const
}

export function useGetHealthQueueDeletes<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.deletes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.deletes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.deletes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueDeletesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.queue.deletes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.deletes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueDeletes<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.deletes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.deletes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.deletes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueDeletesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.queue.deletes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.deletes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueFailedNameKey(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/failed/{name}', params, keyArgs] as const
}

export function useGetHealthQueueFailedName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueFailedNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.failed(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueFailedName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueFailedNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.failed(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueFunctionsKey(
  options?: Parameters<typeof client.health.queue.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/functions', keyArgs] as const
}

export function useGetHealthQueueFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.functions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.functions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.functions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.functions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.functions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.functions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueLogsKey(
  options?: Parameters<typeof client.health.queue.logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/logs', keyArgs] as const
}

export function useGetHealthQueueLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueMailsKey(
  options?: Parameters<typeof client.health.queue.mails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/mails', keyArgs] as const
}

export function useGetHealthQueueMails<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.mails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.mails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.mails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueMails<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.mails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.mails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.mails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueMessagingKey(
  options?: Parameters<typeof client.health.queue.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/messaging', keyArgs] as const
}

export function useGetHealthQueueMessaging<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.messaging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.messaging.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.messaging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMessagingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueMessaging<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.messaging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.messaging.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.messaging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMessagingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueMigrationsKey(
  options?: Parameters<typeof client.health.queue.migrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/migrations', keyArgs] as const
}

export function useGetHealthQueueMigrations<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.migrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.migrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMigrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.migrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueMigrations<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.migrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.migrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueMigrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.migrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueStatsResourcesKey(
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-resources', keyArgs] as const
}

export function useGetHealthQueueStatsResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueStatsResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue['stats-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueStatsResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueStatsResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue['stats-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueStatsUsageKey(
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-usage', keyArgs] as const
}

export function useGetHealthQueueStatsUsage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueStatsUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue['stats-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueStatsUsage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueStatsUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue['stats-usage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthQueueWebhooksKey(
  options?: Parameters<typeof client.health.queue.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/webhooks', keyArgs] as const
}

export function useGetHealthQueueWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthQueueWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.queue.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHealthQueueWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.queue.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthStorageKey() {
  return ['health', '/health/storage'] as const
}

export function useGetHealthStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthStorageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthStorageLocalKey() {
  return ['health', '/health/storage/local'] as const
}

export function useGetHealthStorageLocal<
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.local.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.storage.local.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.storage.local.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthStorageLocalKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.storage.local.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.storage.local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthStorageLocal<
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.local.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.storage.local.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.storage.local.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthStorageLocalKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.storage.local.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.storage.local.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthTimeKey() {
  return ['health', '/health/time'] as const
}

export function useGetHealthTime<
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthTime<
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthTimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleKey() {
  return ['locale', '/locale'] as const
}

export function useGetLocale<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocale<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleCodesKey() {
  return ['locale', '/locale/codes'] as const
}

export function useGetLocaleCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleContinentsKey() {
  return ['locale', '/locale/continents'] as const
}

export function useGetLocaleContinents<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.continents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.continents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleContinentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.continents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleContinents<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.continents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.continents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleContinentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.continents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleCountriesKey() {
  return ['locale', '/locale/countries'] as const
}

export function useGetLocaleCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleCountriesEuKey() {
  return ['locale', '/locale/countries/eu'] as const
}

export function useGetLocaleCountriesEu<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.eu.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.countries.eu.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.eu.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCountriesEuKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.countries.eu.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.eu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleCountriesEu<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.eu.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.countries.eu.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.eu.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCountriesEuKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.countries.eu.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.eu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleCountriesPhonesKey() {
  return ['locale', '/locale/countries/phones'] as const
}

export function useGetLocaleCountriesPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocaleCountriesPhonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleCountriesPhones<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.phones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.countries.phones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocaleCountriesPhonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.countries.phones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleCurrenciesKey() {
  return ['locale', '/locale/currencies'] as const
}

export function useGetLocaleCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCurrenciesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleCurrenciesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocaleLanguagesKey() {
  return ['locale', '/locale/languages'] as const
}

export function useGetLocaleLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocaleLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locale.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocaleLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locale.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingMessagesKey(
  options?: Parameters<typeof client.messaging.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages', keyArgs] as const
}

export function useGetMessagingMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingMessagesEmailKey() {
  return ['messaging', '/messaging/messages/email', 'POST'] as const
}

export function usePostMessagingMessagesEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.email.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.messages.email.post>[0]
      options?: Parameters<typeof client.messaging.messages.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingMessagesEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.messages.email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.messages.email.post>[0]
        options?: Parameters<typeof client.messaging.messages.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.messages.email.post>[0]
            options?: Parameters<typeof client.messaging.messages.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingMessagesEmailMessageIdKey() {
  return ['messaging', '/messaging/messages/email/{messageId}', 'PATCH'] as const
}

export function usePatchMessagingMessagesEmailMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages.email>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingMessagesEmailMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages
          .email(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingMessagesPushKey() {
  return ['messaging', '/messaging/messages/push', 'POST'] as const
}

export function usePostMessagingMessagesPush<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.push.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.push.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.messages.push.post>[0]
      options?: Parameters<typeof client.messaging.messages.push.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingMessagesPushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.messages.push.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.messages.push.post>[0]
        options?: Parameters<typeof client.messaging.messages.push.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.messages.push.post>[0]
            options?: Parameters<typeof client.messaging.messages.push.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages.push.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingMessagesPushMessageIdKey() {
  return ['messaging', '/messaging/messages/push/{messageId}', 'PATCH'] as const
}

export function usePatchMessagingMessagesPushMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages.push>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingMessagesPushMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages
          .push(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingMessagesSmsKey() {
  return ['messaging', '/messaging/messages/sms', 'POST'] as const
}

export function usePostMessagingMessagesSms<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.sms.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.messages.sms.post>[0]
      options?: Parameters<typeof client.messaging.messages.sms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingMessagesSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.messages.sms.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.messages.sms.post>[0]
        options?: Parameters<typeof client.messaging.messages.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.messages.sms.post>[0]
            options?: Parameters<typeof client.messaging.messages.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingMessagesSmsMessageIdKey() {
  return ['messaging', '/messaging/messages/sms/{messageId}', 'PATCH'] as const
}

export function usePatchMessagingMessagesSmsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages.sms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingMessagesSmsMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.messages
          .sms(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingMessagesMessageIdKey(
  params: Parameters<typeof client.messaging.messages>[0],
) {
  return ['messaging', '/messaging/messages/{messageId}', params] as const
}

export function useGetMessagingMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagingMessagesMessageIdKey() {
  return ['messaging', '/messaging/messages/{messageId}', 'DELETE'] as const
}

export function useDeleteMessagingMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging
          .messages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingMessagesMessageIdLogsKey(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/logs', params, keyArgs] as const
}

export function useGetMessagingMessagesMessageIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingMessagesMessageIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingMessagesMessageIdTargetsKey(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/targets', params, keyArgs] as const
}

export function useGetMessagingMessagesMessageIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingMessagesMessageIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingMessagesMessageIdTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.messages(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingProvidersKey(
  options?: Parameters<typeof client.messaging.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/providers', keyArgs] as const
}

export function useGetMessagingProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messaging.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messaging.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingProvidersApnsKey() {
  return ['messaging', '/messaging/providers/apns', 'POST'] as const
}

export function usePostMessagingProvidersApns<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.apns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.apns.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.apns.post>[0]
      options?: Parameters<typeof client.messaging.providers.apns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersApnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.apns.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.apns.post>[0]
        options?: Parameters<typeof client.messaging.providers.apns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.apns.post>[0]
            options?: Parameters<typeof client.messaging.providers.apns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.apns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersApnsProviderIdKey() {
  return ['messaging', '/messaging/providers/apns/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersApnsProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.apns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersApnsProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .apns(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersFcmKey() {
  return ['messaging', '/messaging/providers/fcm', 'POST'] as const
}

export function usePostMessagingProvidersFcm<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.fcm.post>[0]
      options?: Parameters<typeof client.messaging.providers.fcm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersFcmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.fcm.post>[0]
        options?: Parameters<typeof client.messaging.providers.fcm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.fcm.post>[0]
            options?: Parameters<typeof client.messaging.providers.fcm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.fcm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersFcmProviderIdKey() {
  return ['messaging', '/messaging/providers/fcm/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersFcmProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.fcm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersFcmProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .fcm(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersMailgunKey() {
  return ['messaging', '/messaging/providers/mailgun', 'POST'] as const
}

export function usePostMessagingProvidersMailgun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.mailgun.post>[0]
      options?: Parameters<typeof client.messaging.providers.mailgun.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersMailgunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.mailgun.post>[0]
        options?: Parameters<typeof client.messaging.providers.mailgun.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.mailgun.post>[0]
            options?: Parameters<typeof client.messaging.providers.mailgun.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.mailgun.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersMailgunProviderIdKey() {
  return ['messaging', '/messaging/providers/mailgun/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersMailgunProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.mailgun>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersMailgunProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .mailgun(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersMsg91Key() {
  return ['messaging', '/messaging/providers/msg91', 'POST'] as const
}

export function usePostMessagingProvidersMsg91<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.msg91.post>[0]
      options?: Parameters<typeof client.messaging.providers.msg91.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersMsg91Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.msg91.post>[0]
        options?: Parameters<typeof client.messaging.providers.msg91.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.msg91.post>[0]
            options?: Parameters<typeof client.messaging.providers.msg91.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.msg91.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersMsg91ProviderIdKey() {
  return ['messaging', '/messaging/providers/msg91/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersMsg91ProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.msg91>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersMsg91ProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .msg91(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersSendgridKey() {
  return ['messaging', '/messaging/providers/sendgrid', 'POST'] as const
}

export function usePostMessagingProvidersSendgrid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.sendgrid.post>[0]
      options?: Parameters<typeof client.messaging.providers.sendgrid.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersSendgridKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.sendgrid.post>[0]
        options?: Parameters<typeof client.messaging.providers.sendgrid.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.sendgrid.post>[0]
            options?: Parameters<typeof client.messaging.providers.sendgrid.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.sendgrid.post(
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

export function getPatchMessagingProvidersSendgridProviderIdKey() {
  return ['messaging', '/messaging/providers/sendgrid/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersSendgridProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.sendgrid>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersSendgridProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .sendgrid(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersSmtpKey() {
  return ['messaging', '/messaging/providers/smtp', 'POST'] as const
}

export function usePostMessagingProvidersSmtp<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.smtp.post>[0]
      options?: Parameters<typeof client.messaging.providers.smtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersSmtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.smtp.post>[0]
        options?: Parameters<typeof client.messaging.providers.smtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.smtp.post>[0]
            options?: Parameters<typeof client.messaging.providers.smtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.smtp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersSmtpProviderIdKey() {
  return ['messaging', '/messaging/providers/smtp/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersSmtpProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.smtp>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersSmtpProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .smtp(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersTelesignKey() {
  return ['messaging', '/messaging/providers/telesign', 'POST'] as const
}

export function usePostMessagingProvidersTelesign<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.telesign.post>[0]
      options?: Parameters<typeof client.messaging.providers.telesign.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersTelesignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.telesign.post>[0]
        options?: Parameters<typeof client.messaging.providers.telesign.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.telesign.post>[0]
            options?: Parameters<typeof client.messaging.providers.telesign.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.telesign.post(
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

export function getPatchMessagingProvidersTelesignProviderIdKey() {
  return ['messaging', '/messaging/providers/telesign/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersTelesignProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.telesign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersTelesignProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .telesign(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersTextmagicKey() {
  return ['messaging', '/messaging/providers/textmagic', 'POST'] as const
}

export function usePostMessagingProvidersTextmagic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.textmagic.post>[0]
      options?: Parameters<typeof client.messaging.providers.textmagic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersTextmagicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.textmagic.post>[0]
        options?: Parameters<typeof client.messaging.providers.textmagic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.textmagic.post>[0]
            options?: Parameters<typeof client.messaging.providers.textmagic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.textmagic.post(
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

export function getPatchMessagingProvidersTextmagicProviderIdKey() {
  return ['messaging', '/messaging/providers/textmagic/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersTextmagicProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.textmagic>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersTextmagicProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.messaging.providers.textmagic>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .textmagic(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersTwilioKey() {
  return ['messaging', '/messaging/providers/twilio', 'POST'] as const
}

export function usePostMessagingProvidersTwilio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.twilio.post>[0]
      options?: Parameters<typeof client.messaging.providers.twilio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersTwilioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.twilio.post>[0]
        options?: Parameters<typeof client.messaging.providers.twilio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.twilio.post>[0]
            options?: Parameters<typeof client.messaging.providers.twilio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.twilio.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersTwilioProviderIdKey() {
  return ['messaging', '/messaging/providers/twilio/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersTwilioProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.twilio>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersTwilioProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .twilio(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagingProvidersVonageKey() {
  return ['messaging', '/messaging/providers/vonage', 'POST'] as const
}

export function usePostMessagingProvidersVonage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.providers.vonage.post>[0]
      options?: Parameters<typeof client.messaging.providers.vonage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProvidersVonageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.providers.vonage.post>[0]
        options?: Parameters<typeof client.messaging.providers.vonage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.providers.vonage.post>[0]
            options?: Parameters<typeof client.messaging.providers.vonage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers.vonage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProvidersVonageProviderIdKey() {
  return ['messaging', '/messaging/providers/vonage/{providerId}', 'PATCH'] as const
}

export function usePatchMessagingProvidersVonageProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers.vonage>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProvidersVonageProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.providers
          .vonage(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingProvidersProviderIdKey(
  params: Parameters<typeof client.messaging.providers>[0],
) {
  return ['messaging', '/messaging/providers/{providerId}', params] as const
}

export function useGetMessagingProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersProviderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagingProvidersProviderIdKey() {
  return ['messaging', '/messaging/providers/{providerId}', 'DELETE'] as const
}

export function useDeleteMessagingProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingProvidersProviderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging
          .providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingProvidersProviderIdLogsKey(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/providers/{providerId}/logs', params, keyArgs] as const
}

export function useGetMessagingProvidersProviderIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersProviderIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProvidersProviderIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProvidersProviderIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.providers(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingSubscribersSubscriberIdLogsKey(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/subscribers/{subscriberId}/logs', params, keyArgs] as const
}

export function useGetMessagingSubscribersSubscriberIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingSubscribersSubscriberIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.subscribers(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingSubscribersSubscriberIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingSubscribersSubscriberIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.subscribers(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingTopicsKey(
  options?: Parameters<typeof client.messaging.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics', keyArgs] as const
}

export function useGetMessagingTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging.topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingTopicsKey() {
  return ['messaging', '/messaging/topics', 'POST'] as const
}

export function usePostMessagingTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging.topics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging.topics.post>[0]
      options?: Parameters<typeof client.messaging.topics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingTopicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messaging.topics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging.topics.post>[0]
        options?: Parameters<typeof client.messaging.topics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging.topics.post>[0]
            options?: Parameters<typeof client.messaging.topics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.topics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingTopicsTopicIdKey(
  params: Parameters<typeof client.messaging.topics>[0],
) {
  return ['messaging', '/messaging/topics/{topicId}', params] as const
}

export function useGetMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagingTopicsTopicIdKey() {
  return ['messaging', '/messaging/topics/{topicId}', 'DELETE'] as const
}

export function useDeleteMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingTopicsTopicIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.topics(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingTopicsTopicIdKey() {
  return ['messaging', '/messaging/topics/{topicId}', 'PATCH'] as const
}

export function usePatchMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingTopicsTopicIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging.topics(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingTopicsTopicIdLogsKey(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/logs', params, keyArgs] as const
}

export function useGetMessagingTopicsTopicIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingTopicsTopicIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingTopicsTopicIdSubscribersKey(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/subscribers', params, keyArgs] as const
}

export function useGetMessagingTopicsTopicIdSubscribers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdSubscribersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).subscribers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingTopicsTopicIdSubscribers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdSubscribersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging.topics(params).subscribers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingTopicsTopicIdSubscribersKey() {
  return ['messaging', '/messaging/topics/{topicId}/subscribers', 'POST'] as const
}

export function usePostMessagingTopicsTopicIdSubscribers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingTopicsTopicIdSubscribersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.messaging.topics>['subscribers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging
          .topics(params)
          .subscribers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingTopicsTopicIdSubscribersSubscriberIdKey(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
) {
  return [
    'messaging',
    '/messaging/topics/{topicId}/subscribers/{subscriberId}',
    params,
    params2,
  ] as const
}

export function useGetMessagingTopicsTopicIdSubscribersSubscriberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdSubscribersSubscriberIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging
          .topics(params)
          .subscribers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingTopicsTopicIdSubscribersSubscriberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingTopicsTopicIdSubscribersSubscriberIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging
          .topics(params)
          .subscribers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdKey() {
  return ['messaging', '/messaging/topics/{topicId}/subscribers/{subscriberId}', 'DELETE'] as const
}

export function useDeleteMessagingTopicsTopicIdSubscribersSubscriberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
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
              ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging
          .topics(params)
          .subscribers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function useGetSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function usePostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sites.post>[0]
        options?: Parameters<typeof client.sites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sites.post>[0]
            options?: Parameters<typeof client.sites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesFrameworksKey() {
  return ['sites', '/sites/frameworks'] as const
}

export function useGetSitesFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesFrameworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesFrameworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSitesSpecificationsKey() {
  return ['sites', '/sites/specifications'] as const
}

export function useGetSitesSpecifications<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.specifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.specifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.specifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSpecificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sites.specifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.specifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSpecifications<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.specifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sites.specifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sites.specifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSpecificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sites.specifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites.specifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSitesSiteIdKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{siteId}', params] as const
}

export function useGetSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesSiteIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSitesSiteIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSitesSiteIdKey() {
  return ['sites', '/sites/{siteId}', 'PUT'] as const
}

export function usePutSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSitesSiteIdKey() {
  return ['sites', '/sites/{siteId}', 'DELETE'] as const
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSitesSiteIdDeploymentKey() {
  return ['sites', '/sites/{siteId}/deployment', 'PATCH'] as const
}

export function usePatchSitesSiteIdDeployment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSitesSiteIdDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).deployment.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdDeploymentsKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/deployments', params, keyArgs] as const
}

export function useGetSitesSiteIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesSiteIdDeploymentsKey() {
  return ['sites', '/sites/{siteId}/deployments', 'POST'] as const
}

export function usePostSitesSiteIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSitesSiteIdDeploymentsDuplicateKey() {
  return ['sites', '/sites/{siteId}/deployments/duplicate', 'POST'] as const
}

export function usePostSitesSiteIdDeploymentsDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdDeploymentsDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sites>['deployments']['duplicate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .deployments.duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSitesSiteIdDeploymentsTemplateKey() {
  return ['sites', '/sites/{siteId}/deployments/template', 'POST'] as const
}

export function usePostSitesSiteIdDeploymentsTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdDeploymentsTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sites>['deployments']['template']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .deployments.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSitesSiteIdDeploymentsVcsKey() {
  return ['sites', '/sites/{siteId}/deployments/vcs', 'POST'] as const
}

export function usePostSitesSiteIdDeploymentsVcs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdDeploymentsVcsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .deployments.vcs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdDeploymentsDeploymentIdKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
) {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}', params, params2] as const
}

export function useGetSitesSiteIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).deployments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsDeploymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).deployments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSitesSiteIdDeploymentsDeploymentIdKey() {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function useDeleteSitesSiteIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdDeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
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
              ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdDeploymentsDeploymentIdDownloadKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{siteId}/deployments/{deploymentId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSitesSiteIdDeploymentsDeploymentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsDeploymentIdDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sites(params)
          .deployments(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdDeploymentsDeploymentIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdDeploymentsDeploymentIdDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sites(params)
          .deployments(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSitesSiteIdDeploymentsDeploymentIdStatusKey() {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}/status', 'PATCH'] as const
}

export function usePatchSitesSiteIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSitesSiteIdDeploymentsDeploymentIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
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
              ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .deployments(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdLogsKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/logs', params, keyArgs] as const
}

export function useGetSitesSiteIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSitesSiteIdLogsLogIdKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
) {
  return ['sites', '/sites/{siteId}/logs/{logId}', params, params2] as const
}

export function useGetSitesSiteIdLogsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdLogsLogIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).logs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdLogsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdLogsLogIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).logs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSitesSiteIdLogsLogIdKey() {
  return ['sites', '/sites/{siteId}/logs/{logId}', 'DELETE'] as const
}

export function useDeleteSitesSiteIdLogsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdLogsLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .logs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdVariablesKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{siteId}/variables', params] as const
}

export function useGetSitesSiteIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSitesSiteIdVariablesKey() {
  return ['sites', '/sites/{siteId}/variables', 'POST'] as const
}

export function usePostSitesSiteIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['variables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSitesSiteIdVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sites>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sites>['variables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sites>['variables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sites>['variables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sites(params).variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSitesSiteIdVariablesVariableIdKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
) {
  return ['sites', '/sites/{siteId}/variables/{variableId}', params, params2] as const
}

export function useGetSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdVariablesVariableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).variables(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSitesSiteIdVariablesVariableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sites(params).variables(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSitesSiteIdVariablesVariableIdKey() {
  return ['sites', '/sites/{siteId}/variables/{variableId}', 'PUT'] as const
}

export function usePutSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSitesSiteIdVariablesVariableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .variables(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSitesSiteIdVariablesVariableIdKey() {
  return ['sites', '/sites/{siteId}/variables/{variableId}', 'DELETE'] as const
}

export function useDeleteSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSitesSiteIdVariablesVariableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['variables']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sites(params)
          .variables(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorageBucketsKey(
  options?: Parameters<typeof client.storage.buckets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage', '/storage/buckets', keyArgs] as const
}

export function useGetStorageBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storage.buckets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storage.buckets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStorageBucketsKey() {
  return ['storage', '/storage/buckets', 'POST'] as const
}

export function usePostStorageBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.storage.buckets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storage.buckets.post>[0]
      options?: Parameters<typeof client.storage.buckets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStorageBucketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.storage.buckets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storage.buckets.post>[0]
        options?: Parameters<typeof client.storage.buckets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storage.buckets.post>[0]
            options?: Parameters<typeof client.storage.buckets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storage.buckets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdKey(
  params: Parameters<typeof client.storage.buckets>[0],
) {
  return ['storage', '/storage/buckets/{bucketId}', params] as const
}

export function useGetStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStorageBucketsBucketIdKey() {
  return ['storage', '/storage/buckets/{bucketId}', 'PUT'] as const
}

export function usePutStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage.buckets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStorageBucketsBucketIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage.buckets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.storage.buckets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.storage.buckets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.storage.buckets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStorageBucketsBucketIdKey() {
  return ['storage', '/storage/buckets/{bucketId}', 'DELETE'] as const
}

export function useDeleteStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStorageBucketsBucketIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.storage.buckets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdFilesKey(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage', '/storage/buckets/{bucketId}/files', params, keyArgs] as const
}

export function useGetStorageBucketsBucketIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage.buckets(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStorageBucketsBucketIdFilesKey() {
  return ['storage', '/storage/buckets/{bucketId}/files', 'POST'] as const
}

export function usePostStorageBucketsBucketIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStorageBucketsBucketIdFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[0]
        options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[0]
            options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.storage
          .buckets(params)
          .files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdFilesFileIdKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
) {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', params, params2] as const
}

export function useGetStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStorageBucketsBucketIdFilesFileIdKey() {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', 'PUT'] as const
}

export function usePutStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStorageBucketsBucketIdFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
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
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStorageBucketsBucketIdFilesFileIdKey() {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', 'DELETE'] as const
}

export function useDeleteStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStorageBucketsBucketIdFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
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
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdFilesFileIdDownloadKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetStorageBucketsBucketIdFilesFileIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketIdFilesFileIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdDownloadKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdFilesFileIdPreviewKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/preview',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetStorageBucketsBucketIdFilesFileIdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdPreviewKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketIdFilesFileIdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdPreviewKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStorageBucketsBucketIdFilesFileIdViewKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/view',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetStorageBucketsBucketIdFilesFileIdView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdViewKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .view.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorageBucketsBucketIdFilesFileIdView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorageBucketsBucketIdFilesFileIdViewKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storage
          .buckets(params)
          .files(params2)
          .view.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function useGetTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.teams.post>[0]
        options?: Parameters<typeof client.teams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsTeamIdKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}', params] as const
}

export function useGetTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsTeamIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsTeamIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamsTeamIdKey() {
  return ['teams', '/teams/{teamId}', 'PUT'] as const
}

export function usePutTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTeamsTeamIdKey() {
  return ['teams', '/teams/{teamId}', 'DELETE'] as const
}

export function useDeleteTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeamsTeamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsTeamIdMembershipsKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamId}/memberships', params, keyArgs] as const
}

export function useGetTeamsTeamIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsTeamIdMembershipsKey() {
  return ['teams', '/teams/{teamId}/memberships', 'POST'] as const
}

export function usePostTeamsTeamIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsTeamIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsTeamIdMembershipsMembershipIdKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', params, params2] as const
}

export function useGetTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdMembershipsMembershipIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdMembershipsMembershipIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTeamsTeamIdMembershipsMembershipIdKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', 'DELETE'] as const
}

export function useDeleteTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeamsTeamIdMembershipsMembershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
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
              ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .teams(params)
          .memberships(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTeamsTeamIdMembershipsMembershipIdKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', 'PATCH'] as const
}

export function usePatchTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTeamsTeamIdMembershipsMembershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .teams(params)
          .memberships(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTeamsTeamIdMembershipsMembershipIdStatusKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}/status', 'PATCH'] as const
}

export function usePatchTeamsTeamIdMembershipsMembershipIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTeamsTeamIdMembershipsMembershipIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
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
              ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .teams(params)
          .memberships(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsTeamIdPrefsKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/prefs', params] as const
}

export function useGetTeamsTeamIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdPrefsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamIdPrefsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamsTeamIdPrefsKey() {
  return ['teams', '/teams/{teamId}/prefs', 'PUT'] as const
}

export function usePutTeamsTeamIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamsTeamIdPrefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).prefs.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTokensBucketsBucketIdFilesFileIdKey(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/buckets/{bucketId}/files/{fileId}', params, params2, keyArgs] as const
}

export function useGetTokensBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensBucketsBucketIdFilesFileIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens
          .buckets(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensBucketsBucketIdFilesFileIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens
          .buckets(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTokensBucketsBucketIdFilesFileIdKey() {
  return ['tokens', '/tokens/buckets/{bucketId}/files/{fileId}', 'POST'] as const
}

export function usePostTokensBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokensBucketsBucketIdFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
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
              ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tokens
          .buckets(params)
          .files(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTokensTokenIdKey(params: Parameters<typeof client.tokens>[0]) {
  return ['tokens', '/tokens/{tokenId}', params] as const
}

export function useGetTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTokensTokenIdKey() {
  return ['tokens', '/tokens/{tokenId}', 'DELETE'] as const
}

export function useDeleteTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTokensTokenIdKey() {
  return ['tokens', '/tokens/{tokenId}', 'PATCH'] as const
}

export function usePatchTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tokens>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tokens>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tokens>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tokens(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersArgon2Key() {
  return ['users', '/users/argon2', 'POST'] as const
}

export function usePostUsersArgon2<
  TError = Exclude<Awaited<ReturnType<typeof client.users.argon2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.argon2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.argon2.post>[0]
      options?: Parameters<typeof client.users.argon2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersArgon2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.argon2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.argon2.post>[0]
        options?: Parameters<typeof client.users.argon2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.argon2.post>[0]
            options?: Parameters<typeof client.users.argon2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.argon2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersBcryptKey() {
  return ['users', '/users/bcrypt', 'POST'] as const
}

export function usePostUsersBcrypt<
  TError = Exclude<Awaited<ReturnType<typeof client.users.bcrypt.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.bcrypt.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.bcrypt.post>[0]
      options?: Parameters<typeof client.users.bcrypt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersBcryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.bcrypt.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.bcrypt.post>[0]
        options?: Parameters<typeof client.users.bcrypt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.bcrypt.post>[0]
            options?: Parameters<typeof client.users.bcrypt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.bcrypt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdentitiesKey(
  options?: Parameters<typeof client.users.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/identities', keyArgs] as const
}

export function useGetUsersIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersIdentitiesIdentityIdKey() {
  return ['users', '/users/identities/{identityId}', 'DELETE'] as const
}

export function useDeleteUsersIdentitiesIdentityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.identities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdentitiesIdentityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.identities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.identities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.identities(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMd5Key() {
  return ['users', '/users/md5', 'POST'] as const
}

export function usePostUsersMd5<
  TError = Exclude<Awaited<ReturnType<typeof client.users.md5.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.md5.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.md5.post>[0]
      options?: Parameters<typeof client.users.md5.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMd5Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.md5.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.md5.post>[0]
        options?: Parameters<typeof client.users.md5.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.md5.post>[0]
            options?: Parameters<typeof client.users.md5.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.md5.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersPhpassKey() {
  return ['users', '/users/phpass', 'POST'] as const
}

export function usePostUsersPhpass<
  TError = Exclude<Awaited<ReturnType<typeof client.users.phpass.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.phpass.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.phpass.post>[0]
      options?: Parameters<typeof client.users.phpass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersPhpassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.phpass.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.phpass.post>[0]
        options?: Parameters<typeof client.users.phpass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.phpass.post>[0]
            options?: Parameters<typeof client.users.phpass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.phpass.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersScryptKey() {
  return ['users', '/users/scrypt', 'POST'] as const
}

export function usePostUsersScrypt<
  TError = Exclude<Awaited<ReturnType<typeof client.users.scrypt.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.scrypt.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.scrypt.post>[0]
      options?: Parameters<typeof client.users.scrypt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersScryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.scrypt.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.scrypt.post>[0]
        options?: Parameters<typeof client.users.scrypt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.scrypt.post>[0]
            options?: Parameters<typeof client.users.scrypt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.scrypt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersScryptModifiedKey() {
  return ['users', '/users/scrypt-modified', 'POST'] as const
}

export function usePostUsersScryptModified<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.users)['scrypt-modified']['post']>[0]
      options?: Parameters<(typeof client.users)['scrypt-modified']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersScryptModifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.users)['scrypt-modified']['post']>[0]
        options?: Parameters<(typeof client.users)['scrypt-modified']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.users)['scrypt-modified']['post']>[0]
            options?: Parameters<(typeof client.users)['scrypt-modified']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users['scrypt-modified'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersShaKey() {
  return ['users', '/users/sha', 'POST'] as const
}

export function usePostUsersSha<
  TError = Exclude<Awaited<ReturnType<typeof client.users.sha.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.sha.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.sha.post>[0]
      options?: Parameters<typeof client.users.sha.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersShaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.sha.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.sha.post>[0]
        options?: Parameters<typeof client.users.sha.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.sha.post>[0]
            options?: Parameters<typeof client.users.sha.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.sha.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdEmailKey() {
  return ['users', '/users/{userId}/email', 'PATCH'] as const
}

export function usePatchUsersUserIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['email']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['email']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['email']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['email']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).email.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdJwtsKey() {
  return ['users', '/users/{userId}/jwts', 'POST'] as const
}

export function usePostUsersUserIdJwts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['jwts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['jwts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdJwtsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['jwts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['jwts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['jwts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['jwts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).jwts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersUserIdLabelsKey() {
  return ['users', '/users/{userId}/labels', 'PUT'] as const
}

export function usePutUsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['labels']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['labels']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['labels']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['labels']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).labels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdLogsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/logs', params, keyArgs] as const
}

export function useGetUsersUserIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdMembershipsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/memberships', params, keyArgs] as const
}

export function useGetUsersUserIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUsersUserIdMfaKey() {
  return ['users', '/users/{userId}/mfa', 'PATCH'] as const
}

export function usePatchUsersUserIdMfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdMfaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).mfa.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdMfaAuthenticatorsTypeKey() {
  return ['users', '/users/{userId}/mfa/authenticators/{type}', 'DELETE'] as const
}

export function useDeleteUsersUserIdMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['mfa']['authenticators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdMfaAuthenticatorsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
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
              ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .mfa.authenticators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdMfaFactorsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/mfa/factors', params] as const
}

export function useGetUsersUserIdMfaFactors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMfaFactorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMfaFactors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMfaFactorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdMfaRecoveryCodesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/mfa/recovery-codes', params] as const
}

export function useGetUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMfaRecoveryCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).mfa['recovery-codes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdMfaRecoveryCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).mfa['recovery-codes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserIdMfaRecoveryCodesKey() {
  return ['users', '/users/{userId}/mfa/recovery-codes', 'PUT'] as const
}

export function usePutUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserIdMfaRecoveryCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .mfa['recovery-codes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdMfaRecoveryCodesKey() {
  return ['users', '/users/{userId}/mfa/recovery-codes', 'PATCH'] as const
}

export function usePatchUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdMfaRecoveryCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .mfa['recovery-codes'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdNameKey() {
  return ['users', '/users/{userId}/name', 'PATCH'] as const
}

export function usePatchUsersUserIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['name']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['name']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['name']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['name']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['name']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['name']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).name.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdPasswordKey() {
  return ['users', '/users/{userId}/password', 'PATCH'] as const
}

export function usePatchUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['password']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['password']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['password']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['password']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).password.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdPhoneKey() {
  return ['users', '/users/{userId}/phone', 'PATCH'] as const
}

export function usePatchUsersUserIdPhone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['phone']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['phone']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['phone']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['phone']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['phone']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['phone']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).phone.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdPrefsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/prefs', params] as const
}

export function useGetUsersUserIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPrefsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdPrefsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).prefs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUsersUserIdPrefsKey() {
  return ['users', '/users/{userId}/prefs', 'PATCH'] as const
}

export function usePatchUsersUserIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdPrefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).prefs.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdSessionsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/sessions', params] as const
}

export function useGetUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSessionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdSessionsKey() {
  return ['users', '/users/{userId}/sessions', 'POST'] as const
}

export function usePostUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdSessionsKey() {
  return ['users', '/users/{userId}/sessions', 'DELETE'] as const
}

export function useDeleteUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).sessions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersUserIdSessionsSessionIdKey() {
  return ['users', '/users/{userId}/sessions/{sessionId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['sessions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .sessions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdStatusKey() {
  return ['users', '/users/{userId}/status', 'PATCH'] as const
}

export function usePatchUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['status']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTargetsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/targets', params, keyArgs] as const
}

export function useGetUsersUserIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdTargetsKey() {
  return ['users', '/users/{userId}/targets', 'POST'] as const
}

export function usePostUsersUserIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['targets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['targets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['targets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['targets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdTargetsTargetIdKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
) {
  return ['users', '/users/{userId}/targets/{targetId}', params, params2] as const
}

export function useGetUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTargetsTargetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).targets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdTargetsTargetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).targets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdTargetsTargetIdKey() {
  return ['users', '/users/{userId}/targets/{targetId}', 'DELETE'] as const
}

export function useDeleteUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdTargetsTargetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['targets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .targets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdTargetsTargetIdKey() {
  return ['users', '/users/{userId}/targets/{targetId}', 'PATCH'] as const
}

export function usePatchUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdTargetsTargetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .targets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdTokensKey() {
  return ['users', '/users/{userId}/tokens', 'POST'] as const
}

export function usePostUsersUserIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdVerificationKey() {
  return ['users', '/users/{userId}/verification', 'PATCH'] as const
}

export function usePatchUsersUserIdVerification<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verification']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verification']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verification']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verification']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['verification']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['verification']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).verification.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdVerificationPhoneKey() {
  return ['users', '/users/{userId}/verification/phone', 'PATCH'] as const
}

export function usePatchUsersUserIdVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdVerificationPhoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.users>['verification']['phone']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .verification.phone.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
