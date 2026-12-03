import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1ParentMessagesSendMutationKey() {
  return ['v1', '/v1/{parent}/messages:send', 'POST'] as const
}

export function getPostV1ParentMessagesSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentMessagesSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params)['messages:send'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ParentMessagesSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['messages:send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['messages:send']['post']>[1]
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
    const mutationDefaults = getPostV1ParentMessagesSendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
