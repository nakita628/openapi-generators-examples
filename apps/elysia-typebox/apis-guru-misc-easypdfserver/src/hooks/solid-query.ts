import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostMakePdf<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['make-pdf']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['make-pdf']['post']>[0]
            options?: Parameters<(typeof client)['make-pdf']['post']>[1]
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
    const mutationDefaults = getPostMakePdfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
