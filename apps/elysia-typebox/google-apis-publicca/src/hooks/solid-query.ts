import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getPostV1beta1ParentExternalAccountKeysMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/externalAccountKeys', 'POST'] as const
}

export function getPostV1beta1ParentExternalAccountKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentExternalAccountKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).externalAccountKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1ParentExternalAccountKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta1>['externalAccountKeys']['post']
            >[1]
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
    const mutationDefaults = getPostV1beta1ParentExternalAccountKeysMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
