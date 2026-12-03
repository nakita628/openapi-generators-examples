import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostRatesCalculate<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRatesCalculateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
