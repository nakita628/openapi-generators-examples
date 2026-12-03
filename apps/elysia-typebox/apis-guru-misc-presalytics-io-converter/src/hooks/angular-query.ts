import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getSvgconvertKey() {
  return ['svgconvert'] as const
}

export function getPostSvgconvertMutationKey() {
  return ['svgconvert', '/svgconvert', 'POST'] as const
}

export function getPostSvgconvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.svgconvert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.svgconvert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.svgconvert.post>[0]
      options?: Parameters<typeof client.svgconvert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSvgconvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.svgconvert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSvgconvert<
  TError = Exclude<Awaited<ReturnType<typeof client.svgconvert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.svgconvert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.svgconvert.post>[0]
          options?: Parameters<typeof client.svgconvert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSvgconvertMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
