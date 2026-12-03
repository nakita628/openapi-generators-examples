import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getPostV1betaTokenMutationKey() {
  return ['v1beta', '/v1beta/token', 'POST'] as const
}

export function getPostV1betaTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.token.post>[0]
      options?: Parameters<typeof client.v1beta.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1betaToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta.token.post>[0]
          options?: Parameters<typeof client.v1beta.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1betaTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
