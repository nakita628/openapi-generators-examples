import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getItemDraftKey() {
  return ['item_draft'] as const
}

export function getPostItemDraftIndexMutationKey() {
  return ['item_draft', '/item_draft/', 'POST'] as const
}

export function getPostItemDraftIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item_draft.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item_draft.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item_draft.post>[0]
      options: Parameters<typeof client.item_draft.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemDraftIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemDraftIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.item_draft.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.item_draft.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.item_draft.post>[0]
          options: Parameters<typeof client.item_draft.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemDraftIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
