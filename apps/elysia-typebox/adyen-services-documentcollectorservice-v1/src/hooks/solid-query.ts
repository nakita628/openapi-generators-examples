import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCrossBorderInvoicesKey() {
  return ['crossBorderInvoices'] as const
}

export function getPostCrossBorderInvoicesMutationKey() {
  return ['crossBorderInvoices', '/crossBorderInvoices', 'POST'] as const
}

export function getPostCrossBorderInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crossBorderInvoices.post>[0]
      options?: Parameters<typeof client.crossBorderInvoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrossBorderInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crossBorderInvoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrossBorderInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.crossBorderInvoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.crossBorderInvoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.crossBorderInvoices.post>[0]
            options?: Parameters<typeof client.crossBorderInvoices.post>[1]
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
    const mutationDefaults = getPostCrossBorderInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
