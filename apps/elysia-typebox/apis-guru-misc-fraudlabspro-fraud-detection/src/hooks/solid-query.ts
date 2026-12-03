import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostV1OrderFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OrderFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostV1OrderScreen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.order.screen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.order.screen.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.order.screen.post>[0]
            options: Parameters<typeof client.v1.order.screen.post>[1]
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
    const mutationDefaults = getPostV1OrderScreenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
