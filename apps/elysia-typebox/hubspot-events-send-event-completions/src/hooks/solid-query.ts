import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getPostEvents202609SendMutationKey() {
  return ['events', '/events/2026-09/send', 'POST'] as const
}

export function getPostEvents202609SendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609SendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09'].send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEvents202609Send<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.events)['2026-09']['send']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['post']>[1]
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
    const mutationDefaults = getPostEvents202609SendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEvents202609SendBatchMutationKey() {
  return ['events', '/events/2026-09/send/batch', 'POST'] as const
}

export function getPostEvents202609SendBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609SendBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09'].send.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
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
    const mutationDefaults = getPostEvents202609SendBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
