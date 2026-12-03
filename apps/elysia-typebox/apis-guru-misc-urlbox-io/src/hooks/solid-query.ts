import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1RenderSyncMutationKey() {
  return ['v1', '/v1/render/sync', 'POST'] as const
}

export function getPostV1RenderSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.render.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.render.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.render.sync.post>[0]
      options?: Parameters<typeof client.v1.render.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RenderSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.render.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RenderSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.render.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.render.sync.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.render.sync.post>[0]
            options?: Parameters<typeof client.v1.render.sync.post>[1]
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
    const mutationDefaults = getPostV1RenderSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
