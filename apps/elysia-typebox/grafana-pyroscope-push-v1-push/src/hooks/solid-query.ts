import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getPushV1PusherServiceKey() {
  return ['push.v1.PusherService'] as const
}

export function getPostPushV1PusherServicePushMutationKey() {
  return ['push.v1.PusherService', '/push.v1.PusherService/Push', 'POST'] as const
}

export function getPostPushV1PusherServicePushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[0]
      options: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushV1PusherServicePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['push.v1.PusherService'].Push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPushV1PusherServicePush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[0]
            options: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[1]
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
    const mutationDefaults = getPostPushV1PusherServicePushMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
