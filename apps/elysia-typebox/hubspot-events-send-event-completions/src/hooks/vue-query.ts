import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostEvents202609Send<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvents202609SendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvents202609SendBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
