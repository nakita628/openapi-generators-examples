import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCheckSpellingKey() {
  return ['check_spelling'] as const
}

export function getPostCheckSpellingMutationKey() {
  return ['check_spelling', '/check_spelling', 'POST'] as const
}

export function getPostCheckSpellingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_spelling.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_spelling.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.check_spelling.post>[0]
      options?: Parameters<typeof client.check_spelling.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckSpellingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_spelling.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckSpelling<
  TError = Exclude<Awaited<ReturnType<typeof client.check_spelling.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.check_spelling.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.check_spelling.post>[0]
            options?: Parameters<typeof client.check_spelling.post>[1]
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
    const mutationDefaults = getPostCheckSpellingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
