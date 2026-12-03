import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getPostApiPricingHubPricesKey() {
  return ['api', '/api/pricing-hub/prices', 'POST'] as const
}

export function usePostApiPricingHubPrices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[0]
      options: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPricingHubPricesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[0]
        options: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[0]
            options: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['pricing-hub'].prices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConfigKey() {
  return ['config', '/config', 'PUT'] as const
}

export function usePutConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.config.put>[0]
      options: Parameters<typeof client.config.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.config.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.config.put>[0]
        options: Parameters<typeof client.config.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.config.put>[0]
            options: Parameters<typeof client.config.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
