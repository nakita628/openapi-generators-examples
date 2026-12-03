import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ActivityQueryMutationKey() {
  return ['v2', '/v2/activity:query', 'POST'] as const
}

export function getPostV2ActivityQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['activity:query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['activity:query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['activity:query']['post']>[0]
      options?: Parameters<(typeof client.v2)['activity:query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActivityQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['activity:query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV2ActivityQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['activity:query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['activity:query']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['activity:query']['post']>[0]
          options?: Parameters<(typeof client.v2)['activity:query']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2ActivityQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
