import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostModuleAuthV1Token<
  TError = Exclude<Awaited<ReturnType<typeof client.module.auth.v1.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModuleAuthV1TokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
