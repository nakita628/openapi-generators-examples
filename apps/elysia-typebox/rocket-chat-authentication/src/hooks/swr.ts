import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1LoginKey() {
  return ['api', '/api/v1/login', 'POST'] as const
}

export function usePostApiV1Login<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.login.post>[0]
      options?: Parameters<typeof client.api.v1.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.login.post>[0]
        options?: Parameters<typeof client.api.v1.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.login.post>[0]
            options?: Parameters<typeof client.api.v1.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LogoutKey() {
  return ['api', '/api/v1/logout', 'POST'] as const
}

export function usePostApiV1Logout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.logout.post>[0]
      options: Parameters<typeof client.api.v1.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.logout.post>[0]
        options: Parameters<typeof client.api.v1.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.logout.post>[0]
            options: Parameters<typeof client.api.v1.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LoginCodeRedeemKey() {
  return ['api', '/api/v1/loginCode.redeem', 'POST'] as const
}

export function usePostApiV1LoginCodeRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LoginCodeRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['loginCode.redeem'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MeKey() {
  return ['api', '/api/v1/me'] as const
}

export function useGetApiV1Me<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Me<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1Users2faEnableEmailKey() {
  return ['api', '/api/v1/users.2fa.enableEmail', 'POST'] as const
}

export function usePostApiV1Users2faEnableEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1Users2faEnableEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.2fa.enableEmail'].post(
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

export function getPostApiV1Users2faSendEmailCodeKey() {
  return ['api', '/api/v1/users.2fa.sendEmailCode', 'POST'] as const
}

export function usePostApiV1Users2faSendEmailCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1Users2faSendEmailCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.2fa.sendEmailCode'].post(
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

export function getPostApiV1Users2faDisableEmailKey() {
  return ['api', '/api/v1/users.2fa.disableEmail', 'POST'] as const
}

export function usePostApiV1Users2faDisableEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1Users2faDisableEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.2fa.disableEmail'].post(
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

export function getPostApiV1UsersEnableTotpKey() {
  return ['api', '/api/v1/users.enableTotp', 'POST'] as const
}

export function usePostApiV1UsersEnableTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersEnableTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.enableTotp'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersValidateTotpKey() {
  return ['api', '/api/v1/users.validateTotp', 'POST'] as const
}

export function usePostApiV1UsersValidateTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersValidateTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.validateTotp'].post(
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

export function getPostApiV1UsersDisableTotpKey() {
  return ['api', '/api/v1/users.disableTotp', 'POST'] as const
}

export function usePostApiV1UsersDisableTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersDisableTotpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.disableTotp'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersRegenerateTotpCodesKey() {
  return ['api', '/api/v1/users.regenerateTotpCodes', 'POST'] as const
}

export function usePostApiV1UsersRegenerateTotpCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersRegenerateTotpCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[0]
        options: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['users.regenerateTotpCodes'].post(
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

export function getGetApiV1UsersTotpCodesRemainingKey() {
  return ['api', '/api/v1/users.totpCodesRemaining'] as const
}

export function useGetApiV1UsersTotpCodesRemaining<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['users.totpCodesRemaining']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersTotpCodesRemainingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['users.totpCodesRemaining'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersTotpCodesRemaining<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['users.totpCodesRemaining']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersTotpCodesRemainingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['users.totpCodesRemaining'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TwoFactorChallengesSendEmailCodeKey() {
  return ['api', '/api/v1/twoFactorChallenges.sendEmailCode', 'POST'] as const
}

export function usePostApiV1TwoFactorChallengesSendEmailCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TwoFactorChallengesSendEmailCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['twoFactorChallenges.sendEmailCode'].post(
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

export function getPostApiV1TwoFactorChallengesVerifyChallengeKey() {
  return ['api', '/api/v1/twoFactorChallenges.verifyChallenge', 'POST'] as const
}

export function usePostApiV1TwoFactorChallengesVerifyChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TwoFactorChallengesVerifyChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[0]
        options?: Parameters<
          (typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']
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
              (typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['twoFactorChallenges.verifyChallenge'].post(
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
