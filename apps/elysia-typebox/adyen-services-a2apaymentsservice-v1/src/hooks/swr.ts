import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIdealKey() {
  return ['ideal'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPostIdealProfileAuthLinkKey() {
  return ['ideal', '/ideal/profile/auth-link', 'POST'] as const
}

export function usePostIdealProfileAuthLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[0]
      options?: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdealProfileAuthLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[0]
        options?: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[0]
            options?: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ideal.profile['auth-link'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdealProfileAuthenticateKey() {
  return ['ideal', '/ideal/profile/authenticate', 'POST'] as const
}

export function usePostIdealProfileAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ideal.profile.authenticate.post>[0]
      options?: Parameters<typeof client.ideal.profile.authenticate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdealProfileAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ideal.profile.authenticate.post>[0]
        options?: Parameters<typeof client.ideal.profile.authenticate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ideal.profile.authenticate.post>[0]
            options?: Parameters<typeof client.ideal.profile.authenticate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ideal.profile.authenticate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdealProfileRegisterKey() {
  return ['ideal', '/ideal/profile/register', 'POST'] as const
}

export function usePostIdealProfileRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.ideal.profile.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ideal.profile.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ideal.profile.register.post>[0]
      options?: Parameters<typeof client.ideal.profile.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdealProfileRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ideal.profile.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ideal.profile.register.post>[0]
        options?: Parameters<typeof client.ideal.profile.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ideal.profile.register.post>[0]
            options?: Parameters<typeof client.ideal.profile.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ideal.profile.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsCancelKey() {
  return ['payments', '/payments/cancel', 'POST'] as const
}

export function usePostPaymentsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.cancel.post>[0]
      options?: Parameters<typeof client.payments.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.cancel.post>[0]
        options?: Parameters<typeof client.payments.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.cancel.post>[0]
            options?: Parameters<typeof client.payments.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsConfirmKey() {
  return ['payments', '/payments/confirm', 'POST'] as const
}

export function usePostPaymentsConfirm<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.confirm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.confirm.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.confirm.post>[0]
      options?: Parameters<typeof client.payments.confirm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.confirm.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.confirm.post>[0]
        options?: Parameters<typeof client.payments.confirm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.confirm.post>[0]
            options?: Parameters<typeof client.payments.confirm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsDetailsKey() {
  return ['payments', '/payments/details', 'POST'] as const
}

export function usePostPaymentsDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.details.post>[0]
      options?: Parameters<typeof client.payments.details.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.details.post>[0]
        options?: Parameters<typeof client.payments.details.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.details.post>[0]
            options?: Parameters<typeof client.payments.details.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
