import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getMakePdfKey() {
  return ['make-pdf'] as const
}

export function getPostMakePdfMutationKey() {
  return ['make-pdf', '/make-pdf', 'POST'] as const
}

export function getPostMakePdfMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['make-pdf']['post']>[0]
      options?: Parameters<(typeof client)['make-pdf']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMakePdfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['make-pdf'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMakePdf<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['make-pdf']['post']>[0]
          options?: Parameters<(typeof client)['make-pdf']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMakePdfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
