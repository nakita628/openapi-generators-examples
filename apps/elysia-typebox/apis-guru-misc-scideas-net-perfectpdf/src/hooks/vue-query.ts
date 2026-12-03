import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPerfectpdfKey() {
  return ['perfectpdf'] as const
}

export function getPostPerfectpdfApiMutationKey() {
  return ['perfectpdf', '/perfectpdf/api', 'POST'] as const
}

export function getPostPerfectpdfApiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.perfectpdf.api.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.perfectpdf.api.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.perfectpdf.api.post>[0]
      options?: Parameters<typeof client.perfectpdf.api.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPerfectpdfApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.perfectpdf.api.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPerfectpdfApi<
  TError = Exclude<Awaited<ReturnType<typeof client.perfectpdf.api.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.perfectpdf.api.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.perfectpdf.api.post>[0]
            options?: Parameters<typeof client.perfectpdf.api.post>[1]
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
  const mutationDefaults = getPostPerfectpdfApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
