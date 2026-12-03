import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetMediaKey() {
  return ['getMedia'] as const
}

export function getPostGetMediaMutationKey() {
  return ['getMedia', '/getMedia', 'POST'] as const
}

export function getPostGetMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getMedia.post>[0]
      options?: Parameters<typeof client.getMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.getMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.getMedia.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.getMedia.post>[0]
          options?: Parameters<typeof client.getMedia.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
