import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAiAlphaSearchMessagesKey() {
  return ['ai.alpha.search.messages'] as const
}

export function getPostAiAlphaSearchMessagesKey() {
  return ['ai.alpha.search.messages', '/ai.alpha.search.messages', 'POST'] as const
}

export function usePostAiAlphaSearchMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[0]
      options?: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAiAlphaSearchMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[0]
        options?: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[0]
            options?: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ai.alpha.search.messages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
