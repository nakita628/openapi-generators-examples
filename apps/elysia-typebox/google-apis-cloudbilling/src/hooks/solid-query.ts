import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1betaEstimateCostScenarioKey() {
  return ['v1beta:estimateCostScenario'] as const
}

export function getPostV1betaEstimateCostScenarioMutationKey() {
  return ['v1beta:estimateCostScenario', '/v1beta:estimateCostScenario', 'POST'] as const
}

export function getPostV1betaEstimateCostScenarioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1beta:estimateCostScenario']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v1beta:estimateCostScenario']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v1beta:estimateCostScenario']['post']>[0]
      options?: Parameters<(typeof client)['v1beta:estimateCostScenario']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaEstimateCostScenarioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v1beta:estimateCostScenario'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaEstimateCostScenario<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1beta:estimateCostScenario']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v1beta:estimateCostScenario']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v1beta:estimateCostScenario']['post']>[0]
            options?: Parameters<(typeof client)['v1beta:estimateCostScenario']['post']>[1]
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
    const mutationDefaults = getPostV1betaEstimateCostScenarioMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
