import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getConfirmThirdPartyKey() {
  return ['confirmThirdParty'] as const
}

export function getDeclineThirdPartyKey() {
  return ['declineThirdParty'] as const
}

export function getPayoutKey() {
  return ['payout'] as const
}

export function getStoreDetailKey() {
  return ['storeDetail'] as const
}

export function getStoreDetailAndSubmitThirdPartyKey() {
  return ['storeDetailAndSubmitThirdParty'] as const
}

export function getSubmitThirdPartyKey() {
  return ['submitThirdParty'] as const
}

export function getPostConfirmThirdPartyMutationKey() {
  return ['confirmThirdParty', '/confirmThirdParty', 'POST'] as const
}

export function getPostConfirmThirdPartyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.confirmThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.confirmThirdParty.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.confirmThirdParty.post>[0]
      options?: Parameters<typeof client.confirmThirdParty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfirmThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.confirmThirdParty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConfirmThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.confirmThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.confirmThirdParty.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.confirmThirdParty.post>[0]
            options?: Parameters<typeof client.confirmThirdParty.post>[1]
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
    const mutationDefaults = getPostConfirmThirdPartyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeclineThirdPartyMutationKey() {
  return ['declineThirdParty', '/declineThirdParty', 'POST'] as const
}

export function getPostDeclineThirdPartyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.declineThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.declineThirdParty.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.declineThirdParty.post>[0]
      options?: Parameters<typeof client.declineThirdParty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeclineThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.declineThirdParty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeclineThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.declineThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.declineThirdParty.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.declineThirdParty.post>[0]
            options?: Parameters<typeof client.declineThirdParty.post>[1]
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
    const mutationDefaults = getPostDeclineThirdPartyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPayoutMutationKey() {
  return ['payout', '/payout', 'POST'] as const
}

export function getPostPayoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payout.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payout.post>[0]
      options?: Parameters<typeof client.payout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPayout<
  TError = Exclude<Awaited<ReturnType<typeof client.payout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payout.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payout.post>[0]
            options?: Parameters<typeof client.payout.post>[1]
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
    const mutationDefaults = getPostPayoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStoreDetailMutationKey() {
  return ['storeDetail', '/storeDetail', 'POST'] as const
}

export function getPostStoreDetailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.storeDetail.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.storeDetail.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.storeDetail.post>[0]
      options?: Parameters<typeof client.storeDetail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storeDetail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoreDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.storeDetail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.storeDetail.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.storeDetail.post>[0]
            options?: Parameters<typeof client.storeDetail.post>[1]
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
    const mutationDefaults = getPostStoreDetailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStoreDetailAndSubmitThirdPartyMutationKey() {
  return ['storeDetailAndSubmitThirdParty', '/storeDetailAndSubmitThirdParty', 'POST'] as const
}

export function getPostStoreDetailAndSubmitThirdPartyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[0]
      options?: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreDetailAndSubmitThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storeDetailAndSubmitThirdParty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoreDetailAndSubmitThirdParty<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[0]
            options?: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[1]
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
    const mutationDefaults = getPostStoreDetailAndSubmitThirdPartyMutationOptions<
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

export function getPostSubmitThirdPartyMutationKey() {
  return ['submitThirdParty', '/submitThirdParty', 'POST'] as const
}

export function getPostSubmitThirdPartyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.submitThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.submitThirdParty.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.submitThirdParty.post>[0]
      options?: Parameters<typeof client.submitThirdParty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubmitThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.submitThirdParty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubmitThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.submitThirdParty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.submitThirdParty.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.submitThirdParty.post>[0]
            options?: Parameters<typeof client.submitThirdParty.post>[1]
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
    const mutationDefaults = getPostSubmitThirdPartyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
