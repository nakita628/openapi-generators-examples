import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getIdealKey() {
  return ['ideal'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPostIdealProfileAuthLinkMutationKey() {
  return ['ideal', '/ideal/profile/auth-link', 'POST'] as const
}

export function getPostIdealProfileAuthLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[0]
      options?: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdealProfileAuthLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ideal.profile['auth-link'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdealProfileAuthLink<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ideal.profile)['auth-link']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[0]
            options?: Parameters<(typeof client.ideal.profile)['auth-link']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdealProfileAuthLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdealProfileAuthenticateMutationKey() {
  return ['ideal', '/ideal/profile/authenticate', 'POST'] as const
}

export function getPostIdealProfileAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ideal.profile.authenticate.post>[0]
      options?: Parameters<typeof client.ideal.profile.authenticate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdealProfileAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ideal.profile.authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdealProfileAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ideal.profile.authenticate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ideal.profile.authenticate.post>[0]
            options?: Parameters<typeof client.ideal.profile.authenticate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdealProfileAuthenticateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdealProfileRegisterMutationKey() {
  return ['ideal', '/ideal/profile/register', 'POST'] as const
}

export function getPostIdealProfileRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ideal.profile.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ideal.profile.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ideal.profile.register.post>[0]
      options?: Parameters<typeof client.ideal.profile.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdealProfileRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ideal.profile.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdealProfileRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.ideal.profile.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ideal.profile.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ideal.profile.register.post>[0]
            options?: Parameters<typeof client.ideal.profile.register.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdealProfileRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentsCancelMutationKey() {
  return ['payments', '/payments/cancel', 'POST'] as const
}

export function getPostPaymentsCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.cancel.post>[0]
      options?: Parameters<typeof client.payments.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payments.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payments.cancel.post>[0]
            options?: Parameters<typeof client.payments.cancel.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentsCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentsConfirmMutationKey() {
  return ['payments', '/payments/confirm', 'POST'] as const
}

export function getPostPaymentsConfirmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.confirm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.confirm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.confirm.post>[0]
      options?: Parameters<typeof client.payments.confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentsConfirm<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.confirm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.confirm.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payments.confirm.post>[0]
            options?: Parameters<typeof client.payments.confirm.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentsConfirmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPaymentsDetailsMutationKey() {
  return ['payments', '/payments/details', 'POST'] as const
}

export function getPostPaymentsDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.details.post>[0]
      options?: Parameters<typeof client.payments.details.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentsDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.details.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payments.details.post>[0]
            options?: Parameters<typeof client.payments.details.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentsDetailsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
