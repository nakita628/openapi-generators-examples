import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostItemDraftIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.item_draft.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.item_draft.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.item_draft.post>[0]
            options: Parameters<typeof client.item_draft.post>[1]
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
    const mutationDefaults = getPostItemDraftIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
