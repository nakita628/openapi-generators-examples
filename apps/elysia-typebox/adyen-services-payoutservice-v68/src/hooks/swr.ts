import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostConfirmThirdPartyKey() {
  return ['confirmThirdParty', '/confirmThirdParty', 'POST'] as const
}

export function usePostConfirmThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.confirmThirdParty.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.confirmThirdParty.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.confirmThirdParty.post>[0]
      options?: Parameters<typeof client.confirmThirdParty.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConfirmThirdPartyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.confirmThirdParty.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.confirmThirdParty.post>[0]
        options?: Parameters<typeof client.confirmThirdParty.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.confirmThirdParty.post>[0]
            options?: Parameters<typeof client.confirmThirdParty.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.confirmThirdParty.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeclineThirdPartyKey() {
  return ['declineThirdParty', '/declineThirdParty', 'POST'] as const
}

export function usePostDeclineThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.declineThirdParty.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.declineThirdParty.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.declineThirdParty.post>[0]
      options?: Parameters<typeof client.declineThirdParty.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeclineThirdPartyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.declineThirdParty.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.declineThirdParty.post>[0]
        options?: Parameters<typeof client.declineThirdParty.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.declineThirdParty.post>[0]
            options?: Parameters<typeof client.declineThirdParty.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.declineThirdParty.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPayoutKey() {
  return ['payout', '/payout', 'POST'] as const
}

export function usePostPayout<
  TError = Exclude<Awaited<ReturnType<typeof client.payout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payout.post>[0]
      options?: Parameters<typeof client.payout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPayoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payout.post>[0]
        options?: Parameters<typeof client.payout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payout.post>[0]
            options?: Parameters<typeof client.payout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreDetailKey() {
  return ['storeDetail', '/storeDetail', 'POST'] as const
}

export function usePostStoreDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.storeDetail.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.storeDetail.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storeDetail.post>[0]
      options?: Parameters<typeof client.storeDetail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.storeDetail.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storeDetail.post>[0]
        options?: Parameters<typeof client.storeDetail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storeDetail.post>[0]
            options?: Parameters<typeof client.storeDetail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storeDetail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoreDetailAndSubmitThirdPartyKey() {
  return ['storeDetailAndSubmitThirdParty', '/storeDetailAndSubmitThirdParty', 'POST'] as const
}

export function usePostStoreDetailAndSubmitThirdParty<
  TError = Exclude<
    Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[0]
      options?: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoreDetailAndSubmitThirdPartyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.storeDetailAndSubmitThirdParty.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[0]
        options?: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[0]
            options?: Parameters<typeof client.storeDetailAndSubmitThirdParty.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storeDetailAndSubmitThirdParty.post(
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

export function getPostSubmitThirdPartyKey() {
  return ['submitThirdParty', '/submitThirdParty', 'POST'] as const
}

export function usePostSubmitThirdParty<
  TError = Exclude<Awaited<ReturnType<typeof client.submitThirdParty.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.submitThirdParty.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.submitThirdParty.post>[0]
      options?: Parameters<typeof client.submitThirdParty.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubmitThirdPartyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.submitThirdParty.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.submitThirdParty.post>[0]
        options?: Parameters<typeof client.submitThirdParty.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.submitThirdParty.post>[0]
            options?: Parameters<typeof client.submitThirdParty.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.submitThirdParty.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
