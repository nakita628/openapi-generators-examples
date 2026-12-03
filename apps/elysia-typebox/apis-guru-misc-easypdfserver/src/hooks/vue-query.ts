import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostMakePdf<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-pdf']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMakePdfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
