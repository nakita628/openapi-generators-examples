import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1OrderFeedbackKey() {
  return ['v1', '/v1/order/feedback', 'POST'] as const
}

export function usePostV1OrderFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.order.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.order.feedback.post>[0]
      options: Parameters<typeof client.v1.order.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrderFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.order.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.order.feedback.post>[0]
        options: Parameters<typeof client.v1.order.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.order.feedback.post>[0]
            options: Parameters<typeof client.v1.order.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.order.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrderScreenKey() {
  return ['v1', '/v1/order/screen', 'POST'] as const
}

export function usePostV1OrderScreen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.screen.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.order.screen.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.order.screen.post>[0]
      options: Parameters<typeof client.v1.order.screen.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrderScreenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.order.screen.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.order.screen.post>[0]
        options: Parameters<typeof client.v1.order.screen.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.order.screen.post>[0]
            options: Parameters<typeof client.v1.order.screen.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.order.screen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
