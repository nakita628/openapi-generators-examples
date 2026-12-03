import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1OrderFeedbackMutationKey() {
  return ['v1', '/v1/order/feedback', 'POST'] as const
}

export function getPostV1OrderFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.order.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.order.feedback.post>[0]
      options: Parameters<typeof client.v1.order.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrderFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.order.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrderFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.order.feedback.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.order.feedback.post>[0]
            options: Parameters<typeof client.v1.order.feedback.post>[1]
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
  const mutationDefaults = getPostV1OrderFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OrderScreenMutationKey() {
  return ['v1', '/v1/order/screen', 'POST'] as const
}

export function getPostV1OrderScreenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.screen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.order.screen.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.order.screen.post>[0]
      options: Parameters<typeof client.v1.order.screen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrderScreenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.order.screen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OrderScreen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.screen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.order.screen.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.order.screen.post>[0]
            options: Parameters<typeof client.v1.order.screen.post>[1]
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
  const mutationDefaults = getPostV1OrderScreenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
