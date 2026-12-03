import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getItemDraftKey() {
  return ['item_draft'] as const
}

export function getPostItemDraftIndexKey() {
  return ['item_draft', '/item_draft/', 'POST'] as const
}

export function usePostItemDraftIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.item_draft.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item_draft.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item_draft.post>[0]
      options: Parameters<typeof client.item_draft.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemDraftIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item_draft.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item_draft.post>[0]
        options: Parameters<typeof client.item_draft.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item_draft.post>[0]
            options: Parameters<typeof client.item_draft.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_draft.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
