import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPutFormPrimitive<
  TError = Exclude<Awaited<ReturnType<typeof client.form.primitive.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.form.primitive.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.form.primitive.put>[0]
            options?: Parameters<typeof client.form.primitive.put>[1]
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
    const mutationDefaults = getPutFormPrimitiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
