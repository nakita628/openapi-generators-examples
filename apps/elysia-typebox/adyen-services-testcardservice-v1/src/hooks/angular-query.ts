import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getCreateTestCardRangesKey() {
  return ['createTestCardRanges'] as const
}

export function getPostCreateTestCardRangesMutationKey() {
  return ['createTestCardRanges', '/createTestCardRanges', 'POST'] as const
}

export function getPostCreateTestCardRangesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createTestCardRanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createTestCardRanges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createTestCardRanges.post>[0]
      options?: Parameters<typeof client.createTestCardRanges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateTestCardRangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createTestCardRanges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCreateTestCardRanges<
  TError = Exclude<Awaited<ReturnType<typeof client.createTestCardRanges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.createTestCardRanges.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.createTestCardRanges.post>[0]
          options?: Parameters<typeof client.createTestCardRanges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateTestCardRangesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
