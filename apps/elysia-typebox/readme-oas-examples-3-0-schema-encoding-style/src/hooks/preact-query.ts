import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormKey() {
  return ['form'] as const
}

export function getPutFormPrimitiveMutationKey() {
  return ['form', '/form/primitive', 'PUT'] as const
}

export function getPutFormPrimitiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.form.primitive.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.form.primitive.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.form.primitive.put>[0]
      options?: Parameters<typeof client.form.primitive.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFormPrimitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.form.primitive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFormPrimitive<
  TError = Exclude<Awaited<ReturnType<typeof client.form.primitive.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.form.primitive.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.form.primitive.put>[0]
          options?: Parameters<typeof client.form.primitive.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFormPrimitiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
