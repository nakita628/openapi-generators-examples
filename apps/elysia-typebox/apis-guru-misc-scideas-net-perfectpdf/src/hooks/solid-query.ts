import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostPerfectpdfApi<
  TError = Exclude<Awaited<ReturnType<typeof client.perfectpdf.api.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.perfectpdf.api.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.perfectpdf.api.post>[0]
            options?: Parameters<typeof client.perfectpdf.api.post>[1]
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
    const mutationDefaults = getPostPerfectpdfApiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
