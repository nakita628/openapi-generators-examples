import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostRatesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rates.calculate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rates.calculate.post>[0]
            options?: Parameters<typeof client.rates.calculate.post>[1]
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
  const mutationDefaults = getPostRatesCalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
