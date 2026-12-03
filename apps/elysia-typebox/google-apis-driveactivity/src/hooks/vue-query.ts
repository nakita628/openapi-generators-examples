import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostV2ActivityQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['activity:query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActivityQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
