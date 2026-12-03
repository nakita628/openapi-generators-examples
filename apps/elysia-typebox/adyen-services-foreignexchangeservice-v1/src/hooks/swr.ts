import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRatesKey() {
  return ['rates'] as const
}

export function getPostRatesCalculateKey() {
  return ['rates', '/rates/calculate', 'POST'] as const
}

export function usePostRatesCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.calculate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rates.calculate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rates.calculate.post>[0]
      options?: Parameters<typeof client.rates.calculate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRatesCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rates.calculate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rates.calculate.post>[0]
        options?: Parameters<typeof client.rates.calculate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rates.calculate.post>[0]
            options?: Parameters<typeof client.rates.calculate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rates.calculate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
