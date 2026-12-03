import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getStreamsKey() {
  return ['streams'] as const
}

export function getPostStreamsMutationKey() {
  return ['streams', '/streams', 'POST'] as const
}

export function getPostStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.streams.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.streams.post>[0]
      options: Parameters<typeof client.streams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.streams.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.streams.post>[0]
          options: Parameters<typeof client.streams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStreamsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
