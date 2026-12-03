import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostSvgconvert<
  TError = Exclude<Awaited<ReturnType<typeof client.svgconvert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.svgconvert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.svgconvert.post>[0]
            options?: Parameters<typeof client.svgconvert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSvgconvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
