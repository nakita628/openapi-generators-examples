import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPushV1PusherServiceKey() {
  return ['push.v1.PusherService'] as const
}

export function getPostPushV1PusherServicePushKey() {
  return ['push.v1.PusherService', '/push.v1.PusherService/Push', 'POST'] as const
}

export function usePostPushV1PusherServicePush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[0]
      options: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPushV1PusherServicePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['push.v1.PusherService']['Push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[0]
        options: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[0]
            options: Parameters<(typeof client)['push.v1.PusherService']['Push']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['push.v1.PusherService'].Push.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
