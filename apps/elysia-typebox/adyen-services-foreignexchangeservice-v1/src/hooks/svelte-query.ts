import { createMutation, mutationOptions } from '@tanstack/svelte-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/svelte-query'
import { client } from '../lib'

export function getRatesKey() {
  return ['rates'] as const
}

export function getPostRatesCalculateMutationKey() {
  return ['rates', '/rates/calculate', 'POST'] as const
}

export function getPostRatesCalculateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rates.calculate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rates.calculate.post>[0]
      options?: Parameters<typeof client.rates.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRatesCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rates.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRatesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rates.calculate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rates.calculate.post>[0]
          options?: Parameters<typeof client.rates.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRatesCalculateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
