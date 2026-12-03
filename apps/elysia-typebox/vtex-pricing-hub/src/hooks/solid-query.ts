import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getPostApiPricingHubPricesMutationKey() {
  return ['api', '/api/pricing-hub/prices', 'POST'] as const
}

export function getPostApiPricingHubPricesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[0]
      options: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPricingHubPricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['pricing-hub'].prices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPricingHubPrices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['pricing-hub']['prices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[0]
            options: Parameters<(typeof client.api)['pricing-hub']['prices']['post']>[1]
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
    const mutationDefaults = getPostApiPricingHubPricesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutConfigMutationKey() {
  return ['config', '/config', 'PUT'] as const
}

export function getPutConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.put>[0]
      options: Parameters<typeof client.config.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.put>[0]
            options: Parameters<typeof client.config.put>[1]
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
    const mutationDefaults = getPutConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
