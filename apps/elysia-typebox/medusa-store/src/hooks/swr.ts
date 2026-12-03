import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getStoreKey() {
  return ['store'] as const
}

export function getPostAuthCustomerEmailpassVerificationConfirmKey() {
  return ['auth', '/auth/customer/emailpass/verification/confirm', 'POST'] as const
}

export function usePostAuthCustomerEmailpassVerificationConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[0]
      options?: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerEmailpassVerificationConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[0]
        options?: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[0]
            options?: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.customer.emailpass.verification.confirm.post(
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

export function getGetAuthCustomerProvidersKey() {
  return ['auth', '/auth/customer/providers'] as const
}

export function useGetAuthCustomerProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.customer.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.customer.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthCustomerProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.customer.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthCustomerProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.customer.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.customer.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthCustomerProvidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.customer.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthCustomerAuthProviderKey() {
  return ['auth', '/auth/customer/{auth_provider}', 'POST'] as const
}

export function usePostAuthCustomerAuthProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerAuthProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.customer>['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.customer>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.customer(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthCustomerAuthProviderCallbackKey() {
  return ['auth', '/auth/customer/{auth_provider}/callback', 'POST'] as const
}

export function usePostAuthCustomerAuthProviderCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerAuthProviderCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .customer(params)
          .callback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthCustomerAuthProviderRegisterKey() {
  return ['auth', '/auth/customer/{auth_provider}/register', 'POST'] as const
}

export function usePostAuthCustomerAuthProviderRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerAuthProviderRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .customer(params)
          .register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthCustomerAuthProviderResetPasswordKey() {
  return ['auth', '/auth/customer/{auth_provider}/reset-password', 'POST'] as const
}

export function usePostAuthCustomerAuthProviderResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerAuthProviderResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.auth.customer>['reset-password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .customer(params)
          ['reset-password'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthCustomerAuthProviderUpdateKey() {
  return ['auth', '/auth/customer/{auth_provider}/update', 'POST'] as const
}

export function usePostAuthCustomerAuthProviderUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthCustomerAuthProviderUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth
          .customer(params)
          .update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthMfaChallengesIdVerifyKey() {
  return ['auth', '/auth/mfa/challenges/{id}/verify', 'POST'] as const
}

export function usePostAuthMfaChallengesIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.mfa.challenges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthMfaChallengesIdVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.mfa
          .challenges(params)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthMfaFactorsKey() {
  return ['auth', '/auth/mfa/factors'] as const
}

export function useGetAuthMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.mfa.factors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthMfaFactorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.mfa.factors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthMfaFactorsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.mfa.factors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthMfaFactorsKey() {
  return ['auth', '/auth/mfa/factors', 'POST'] as const
}

export function usePostAuthMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.mfa.factors.post>[0]
      options?: Parameters<typeof client.auth.mfa.factors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthMfaFactorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.mfa.factors.post>[0]
        options?: Parameters<typeof client.auth.mfa.factors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.mfa.factors.post>[0]
            options?: Parameters<typeof client.auth.mfa.factors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.mfa.factors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthMfaFactorsIdKey() {
  return ['auth', '/auth/mfa/factors/{id}', 'DELETE'] as const
}

export function useDeleteAuthMfaFactorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.mfa.factors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthMfaFactorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.mfa.factors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthMfaFactorsIdVerifyKey() {
  return ['auth', '/auth/mfa/factors/{id}/verify', 'POST'] as const
}

export function usePostAuthMfaFactorsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.mfa.factors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthMfaFactorsIdVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.mfa
          .factors(params)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthMfaRecoveryCodesKey() {
  return ['auth', '/auth/mfa/recovery-codes', 'POST'] as const
}

export function usePostAuthMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthMfaRecoveryCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
        options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
            options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.mfa['recovery-codes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthSessionKey() {
  return ['auth', '/auth/session', 'POST'] as const
}

export function usePostAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.session.post>[0]
      options?: Parameters<typeof client.auth.session.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.session.post>[0]
        options?: Parameters<typeof client.auth.session.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.session.post>[0]
            options?: Parameters<typeof client.auth.session.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.session.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthSessionKey() {
  return ['auth', '/auth/session', 'DELETE'] as const
}

export function useDeleteAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.session.delete>[0]
      options?: Parameters<typeof client.auth.session.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.session.delete>[0]
        options?: Parameters<typeof client.auth.session.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.session.delete>[0]
            options?: Parameters<typeof client.auth.session.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.session.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthTokenRefreshKey() {
  return ['auth', '/auth/token/refresh', 'POST'] as const
}

export function usePostAuthTokenRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.token.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.token.refresh.post>[0]
      options?: Parameters<typeof client.auth.token.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthTokenRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.token.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.token.refresh.post>[0]
        options?: Parameters<typeof client.auth.token.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.token.refresh.post>[0]
            options?: Parameters<typeof client.auth.token.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.token.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthVerificationConfirmKey() {
  return ['auth', '/auth/verification/confirm', 'POST'] as const
}

export function usePostAuthVerificationConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.confirm.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.verification.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.verification.confirm.post>[0]
      options?: Parameters<typeof client.auth.verification.confirm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthVerificationConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.verification.confirm.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.verification.confirm.post>[0]
        options?: Parameters<typeof client.auth.verification.confirm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.verification.confirm.post>[0]
            options?: Parameters<typeof client.auth.verification.confirm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.verification.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthVerificationRequestKey() {
  return ['auth', '/auth/verification/request', 'POST'] as const
}

export function usePostAuthVerificationRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.request.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.verification.request.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.verification.request.post>[0]
      options?: Parameters<typeof client.auth.verification.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthVerificationRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.verification.request.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.verification.request.post>[0]
        options?: Parameters<typeof client.auth.verification.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.verification.request.post>[0]
            options?: Parameters<typeof client.auth.verification.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.verification.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsKey() {
  return ['store', '/store/carts', 'POST'] as const
}

export function usePostStoreCarts<
  TError = Exclude<Awaited<ReturnType<typeof client.store.carts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.carts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.carts.post>[0]
      options: Parameters<typeof client.store.carts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.store.carts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.carts.post>[0]
        options: Parameters<typeof client.store.carts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.carts.post>[0]
            options: Parameters<typeof client.store.carts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.carts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreCartsIdKey(
  params: Parameters<typeof client.store.carts>[0],
  options: Parameters<ReturnType<typeof client.store.carts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/carts/{id}', params, keyArgs] as const
}

export function useGetStoreCartsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.carts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCartsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.carts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCartsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.carts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCartsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.carts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreCartsIdKey() {
  return ['store', '/store/carts/{id}', 'POST'] as const
}

export function usePostStoreCartsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.carts(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdCompleteKey() {
  return ['store', '/store/carts/{id}/complete', 'POST'] as const
}

export function usePostStoreCartsIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdCustomerKey() {
  return ['store', '/store/carts/{id}/customer', 'POST'] as const
}

export function usePostStoreCartsIdCustomer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          .customer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdGiftCardsKey() {
  return ['store', '/store/carts/{id}/gift-cards', 'POST'] as const
}

export function usePostStoreCartsIdGiftCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdGiftCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['gift-cards'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoreCartsIdGiftCardsKey() {
  return ['store', '/store/carts/{id}/gift-cards', 'DELETE'] as const
}

export function useDeleteStoreCartsIdGiftCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoreCartsIdGiftCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['gift-cards'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdLineItemsKey() {
  return ['store', '/store/carts/{id}/line-items', 'POST'] as const
}

export function usePostStoreCartsIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdLineItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['line-items'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdLineItemsLineIdKey() {
  return ['store', '/store/carts/{id}/line-items/{line_id}', 'POST'] as const
}

export function usePostStoreCartsIdLineItemsLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdLineItemsLineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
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
              ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['line-items'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoreCartsIdLineItemsLineIdKey() {
  return ['store', '/store/carts/{id}/line-items/{line_id}', 'DELETE'] as const
}

export function useDeleteStoreCartsIdLineItemsLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoreCartsIdLineItemsLineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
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
              ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['line-items'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdPromotionsKey() {
  return ['store', '/store/carts/{id}/promotions', 'POST'] as const
}

export function usePostStoreCartsIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          .promotions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoreCartsIdPromotionsKey() {
  return ['store', '/store/carts/{id}/promotions', 'DELETE'] as const
}

export function useDeleteStoreCartsIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoreCartsIdPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          .promotions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdShippingMethodsKey() {
  return ['store', '/store/carts/{id}/shipping-methods', 'POST'] as const
}

export function usePostStoreCartsIdShippingMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdShippingMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.store.carts>['shipping-methods']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['shipping-methods'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdStoreCreditsKey() {
  return ['store', '/store/carts/{id}/store-credits', 'POST'] as const
}

export function usePostStoreCartsIdStoreCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdStoreCreditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .carts(params)
          ['store-credits'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreCartsIdTaxesKey() {
  return ['store', '/store/carts/{id}/taxes', 'POST'] as const
}

export function usePostStoreCartsIdTaxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCartsIdTaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[0]
            options: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.carts(params).taxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreCollectionsKey(
  options: Parameters<typeof client.store.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/collections', keyArgs] as const
}

export function useGetStoreCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.store.collections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.store.collections.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreCollectionsIdKey(
  params: Parameters<typeof client.store.collections>[0],
  options: Parameters<ReturnType<typeof client.store.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/collections/{id}', params, keyArgs] as const
}

export function useGetStoreCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.collections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCollectionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.collections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCollectionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreCurrenciesKey(
  options: Parameters<typeof client.store.currencies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/currencies', keyArgs] as const
}

export function useGetStoreCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.store.currencies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.store.currencies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreCurrenciesCodeKey(
  params: Parameters<typeof client.store.currencies>[0],
  options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/currencies/{code}', params, keyArgs] as const
}

export function useGetStoreCurrenciesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.currencies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCurrenciesCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.currencies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCurrenciesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.currencies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCurrenciesCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.currencies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreCustomersKey() {
  return ['store', '/store/customers', 'POST'] as const
}

export function usePostStoreCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.customers.post>[0]
      options: Parameters<typeof client.store.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.store.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.customers.post>[0]
        options: Parameters<typeof client.store.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.customers.post>[0]
            options: Parameters<typeof client.store.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreCustomersMeKey(
  options: Parameters<typeof client.store.customers.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me', keyArgs] as const
}

export function useGetStoreCustomersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.customers.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCustomersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.customers.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreCustomersMeKey() {
  return ['store', '/store/customers/me', 'POST'] as const
}

export function usePostStoreCustomersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.customers.me.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.customers.me.post>[0]
      options: Parameters<typeof client.store.customers.me.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCustomersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.store.customers.me.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.customers.me.post>[0]
        options: Parameters<typeof client.store.customers.me.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.customers.me.post>[0]
            options: Parameters<typeof client.store.customers.me.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.customers.me.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreCustomersMeAddressesKey(
  options: Parameters<typeof client.store.customers.me.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me/addresses', keyArgs] as const
}

export function useGetStoreCustomersMeAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.customers.me.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCustomersMeAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.customers.me.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreCustomersMeAddressesKey() {
  return ['store', '/store/customers/me/addresses', 'POST'] as const
}

export function usePostStoreCustomersMeAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.customers.me.addresses.post>[0]
      options: Parameters<typeof client.store.customers.me.addresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCustomersMeAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.customers.me.addresses.post>[0]
        options: Parameters<typeof client.store.customers.me.addresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.customers.me.addresses.post>[0]
            options: Parameters<typeof client.store.customers.me.addresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.customers.me.addresses.post(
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

export function getGetStoreCustomersMeAddressesAddressIdKey(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me/addresses/{address_id}', params, keyArgs] as const
}

export function useGetStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeAddressesAddressIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreCustomersMeAddressesAddressIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.customers.me.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreCustomersMeAddressesAddressIdKey() {
  return ['store', '/store/customers/me/addresses/{address_id}', 'POST'] as const
}

export function usePostStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[0]
        options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreCustomersMeAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[0]
        options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[0]
            options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.customers.me
          .addresses(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoreCustomersMeAddressesAddressIdKey() {
  return ['store', '/store/customers/me/addresses/{address_id}', 'DELETE'] as const
}

export function useDeleteStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoreCustomersMeAddressesAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.customers.me
          .addresses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreGiftCardsIdOrCodeKey(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/gift-cards/{idOrCode}', params, keyArgs] as const
}

export function useGetStoreGiftCardsIdOrCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreGiftCardsIdOrCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['gift-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreGiftCardsIdOrCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreGiftCardsIdOrCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['gift-cards'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreLocalesKey(options: Parameters<typeof client.store.locales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/locales', keyArgs] as const
}

export function useGetStoreLocales<
  TError = Exclude<Awaited<ReturnType<typeof client.store.locales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.locales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreLocalesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreLocales<
  TError = Exclude<Awaited<ReturnType<typeof client.store.locales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.locales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreLocalesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreOrdersKey(options: Parameters<typeof client.store.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/orders', keyArgs] as const
}

export function useGetStoreOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.store.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.store.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreOrdersIdKey(
  params: Parameters<typeof client.store.orders>[0],
  options: Parameters<ReturnType<typeof client.store.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/orders/{id}', params, keyArgs] as const
}

export function useGetStoreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreOrdersIdTransferAcceptKey() {
  return ['store', '/store/orders/{id}/transfer/accept', 'POST'] as const
}

export function usePostStoreOrdersIdTransferAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreOrdersIdTransferAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[1]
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
              ReturnType<typeof client.store.orders>['transfer']['accept']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.store.orders>['transfer']['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .orders(params)
          .transfer.accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreOrdersIdTransferCancelKey() {
  return ['store', '/store/orders/{id}/transfer/cancel', 'POST'] as const
}

export function usePostStoreOrdersIdTransferCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreOrdersIdTransferCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[1]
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
              ReturnType<typeof client.store.orders>['transfer']['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.store.orders>['transfer']['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .orders(params)
          .transfer.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreOrdersIdTransferDeclineKey() {
  return ['store', '/store/orders/{id}/transfer/decline', 'POST'] as const
}

export function usePostStoreOrdersIdTransferDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.store.orders>['transfer']['decline']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreOrdersIdTransferDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.store.orders>['transfer']['decline']['post']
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
              ReturnType<typeof client.store.orders>['transfer']['decline']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.store.orders>['transfer']['decline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .orders(params)
          .transfer.decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreOrdersIdTransferRequestKey() {
  return ['store', '/store/orders/{id}/transfer/request', 'POST'] as const
}

export function usePostStoreOrdersIdTransferRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['request']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.store.orders>['transfer']['request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreOrdersIdTransferRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.store.orders>['transfer']['request']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.store.orders>['transfer']['request']['post']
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
              ReturnType<typeof client.store.orders>['transfer']['request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.store.orders>['transfer']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store
          .orders(params)
          .transfer.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStorePaymentCollectionsKey() {
  return ['store', '/store/payment-collections', 'POST'] as const
}

export function usePostStorePaymentCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.store)['payment-collections']['post']>[0]
      options: Parameters<(typeof client.store)['payment-collections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStorePaymentCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.store)['payment-collections']['post']>[0]
        options: Parameters<(typeof client.store)['payment-collections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.store)['payment-collections']['post']>[0]
            options: Parameters<(typeof client.store)['payment-collections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store['payment-collections'].post(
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

export function getPostStorePaymentCollectionsIdPaymentSessionsKey() {
  return ['store', '/store/payment-collections/{id}/payment-sessions', 'POST'] as const
}

export function usePostStorePaymentCollectionsIdPaymentSessions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['payment-collections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStorePaymentCollectionsIdPaymentSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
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
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store['payment-collections'](params)[
          'payment-sessions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStorePaymentCollectionsIdPaymentSessionsSessionIdKey() {
  return ['store', '/store/payment-collections/{id}/payment-sessions/{session_id}', 'POST'] as const
}

export function usePostStorePaymentCollectionsIdPaymentSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['payment-collections']>[0],
  params2: Parameters<
    ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStorePaymentCollectionsIdPaymentSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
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
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store['payment-collections'](params)
          ['payment-sessions'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStorePaymentProvidersKey(
  options: Parameters<(typeof client.store)['payment-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/payment-providers', keyArgs] as const
}

export function useGetStorePaymentProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['payment-providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorePaymentProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['payment-providers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStorePaymentProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['payment-providers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStorePaymentProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['payment-providers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductCategoriesKey(
  options: Parameters<(typeof client.store)['product-categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-categories', keyArgs] as const
}

export function useGetStoreProductCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-categories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-categories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductCategoriesIdKey(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-categories/{id}', params, keyArgs] as const
}

export function useGetStoreProductCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-categories'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-categories'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductOptionsKey(
  options: Parameters<(typeof client.store)['product-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-options', keyArgs] as const
}

export function useGetStoreProductOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-options']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-options'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-options']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-options'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductOptionsIdKey(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-options/{id}', params, keyArgs] as const
}

export function useGetStoreProductOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductOptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-options'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductOptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductOptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-options'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductTagsKey(
  options: Parameters<(typeof client.store)['product-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-tags', keyArgs] as const
}

export function useGetStoreProductTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductTagsIdKey(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-tags/{id}', params, keyArgs] as const
}

export function useGetStoreProductTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-tags'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-tags'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductTypesKey(
  options: Parameters<(typeof client.store)['product-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-types', keyArgs] as const
}

export function useGetStoreProductTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductTypesIdKey(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-types/{id}', params, keyArgs] as const
}

export function useGetStoreProductTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTypesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductTypesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductVariantsKey(
  options: Parameters<(typeof client.store)['product-variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-variants', keyArgs] as const
}

export function useGetStoreProductVariants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-variants']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductVariantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-variants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductVariants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['product-variants']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductVariantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['product-variants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductsKey(options: Parameters<typeof client.store.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/products', keyArgs] as const
}

export function useGetStoreProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.store.products.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.store.products.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreProductsIdKey(
  params: Parameters<typeof client.store.products>[0],
  options: Parameters<ReturnType<typeof client.store.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/products/{id}', params, keyArgs] as const
}

export function useGetStoreProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreProductsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreRegionsKey(options: Parameters<typeof client.store.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/regions', keyArgs] as const
}

export function useGetStoreRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.regions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.regions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.store.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreRegionsIdKey(
  params: Parameters<typeof client.store.regions>[0],
  options: Parameters<ReturnType<typeof client.store.regions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/regions/{id}', params, keyArgs] as const
}

export function useGetStoreRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.regions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreRegionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.regions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.store.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreRegionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreReturnReasonsKey(
  options: Parameters<(typeof client.store)['return-reasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/return-reasons', keyArgs] as const
}

export function useGetStoreReturnReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['return-reasons']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreReturnReasonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['return-reasons'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreReturnReasons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['return-reasons']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreReturnReasonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['return-reasons'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStoreReturnReasonsIdKey(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/return-reasons/{id}', params, keyArgs] as const
}

export function useGetStoreReturnReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreReturnReasonsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['return-reasons'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreReturnReasonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreReturnReasonsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['return-reasons'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreReturnsKey() {
  return ['store', '/store/returns', 'POST'] as const
}

export function usePostStoreReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.store.returns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.returns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.returns.post>[0]
      options: Parameters<typeof client.store.returns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreReturnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.store.returns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.returns.post>[0]
        options: Parameters<typeof client.store.returns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.returns.post>[0]
            options: Parameters<typeof client.store.returns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.returns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreSearchKey() {
  return ['store', '/store/search', 'POST'] as const
}

export function usePostStoreSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.store.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.store.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.store.search.post>[0]
      options: Parameters<typeof client.store.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.store.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.store.search.post>[0]
        options: Parameters<typeof client.store.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.store.search.post>[0]
            options: Parameters<typeof client.store.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.store.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoreShippingOptionsKey(
  options: Parameters<(typeof client.store)['shipping-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/shipping-options', keyArgs] as const
}

export function useGetStoreShippingOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['shipping-options']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreShippingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['shipping-options'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreShippingOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['shipping-options']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreShippingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['shipping-options'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreShippingOptionsIdCalculateKey() {
  return ['store', '/store/shipping-options/{id}/calculate', 'POST'] as const
}

export function usePostStoreShippingOptionsIdCalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['shipping-options']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreShippingOptionsIdCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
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
              ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.store['shipping-options'](params).calculate.post(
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

export function getGetStoreStoreCreditAccountsKey(
  options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/store-credit-accounts', keyArgs] as const
}

export function useGetStoreStoreCreditAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreStoreCreditAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['store-credit-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreStoreCreditAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreStoreCreditAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.store['store-credit-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoreStoreCreditAccountsClaimKey() {
  return ['store', '/store/store-credit-accounts/claim', 'POST'] as const
}

export function usePostStoreStoreCreditAccountsClaim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[0]
      options: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreStoreCreditAccountsClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[0]
        options: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[0]
            options: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.store['store-credit-accounts'].claim.post(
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

export function getGetStoreStoreCreditAccountsIdKey(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/store-credit-accounts/{id}', params, keyArgs] as const
}

export function useGetStoreStoreCreditAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreStoreCreditAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.store['store-credit-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoreStoreCreditAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoreStoreCreditAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.store['store-credit-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
