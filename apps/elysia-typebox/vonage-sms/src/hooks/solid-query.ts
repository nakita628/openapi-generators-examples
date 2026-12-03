import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getPostFormatMutationKey() {
  return ['{format}', '/{format}', 'POST'] as const
}

export function getPostFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['post']>[0]
      options?: Parameters<ReturnType<typeof client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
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
    const mutationDefaults = getPostFormatMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
