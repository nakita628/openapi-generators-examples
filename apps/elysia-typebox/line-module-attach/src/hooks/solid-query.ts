import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getModuleKey() {
  return ['module'] as const
}

export function getPostModuleAuthV1TokenMutationKey() {
  return ['module', '/module/auth/v1/token', 'POST'] as const
}

export function getPostModuleAuthV1TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.module.auth.v1.token.post>[0]
      options?: Parameters<typeof client.module.auth.v1.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModuleAuthV1TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.module.auth.v1.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModuleAuthV1Token<
  TError = Exclude<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.module.auth.v1.token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.module.auth.v1.token.post>[0]
            options?: Parameters<typeof client.module.auth.v1.token.post>[1]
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
    const mutationDefaults = getPostModuleAuthV1TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
