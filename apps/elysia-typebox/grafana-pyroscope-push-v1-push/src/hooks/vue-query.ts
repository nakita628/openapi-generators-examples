import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostPushV1PusherServicePush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushV1PusherServicePushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
