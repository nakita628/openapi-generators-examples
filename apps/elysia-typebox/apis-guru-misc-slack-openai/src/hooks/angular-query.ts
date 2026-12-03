import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAiAlphaSearchMessagesKey() {
  return ['ai.alpha.search.messages'] as const
}

export function getPostAiAlphaSearchMessagesMutationKey() {
  return ['ai.alpha.search.messages', '/ai.alpha.search.messages', 'POST'] as const
}

export function getPostAiAlphaSearchMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[0]
      options?: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiAlphaSearchMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ai.alpha.search.messages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAiAlphaSearchMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['ai.alpha.search.messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[0]
          options?: Parameters<(typeof client)['ai.alpha.search.messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiAlphaSearchMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
