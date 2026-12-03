import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getSubscribeKey() {
  return ['subscribe'] as const
}

export function getPostSubscribeMutationKey() {
  return ['subscribe', '/subscribe', 'POST'] as const
}

export function getPostSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscribe.post>[0]
      options?: Parameters<typeof client.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscribe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscribe.post>[0]
          options?: Parameters<typeof client.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
