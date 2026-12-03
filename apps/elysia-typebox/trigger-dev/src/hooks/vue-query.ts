import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1EventsMutationKey() {
  return ['api', '/api/v1/events', 'POST'] as const
}

export function getPostApiV1EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.events.post>[0]
      options?: Parameters<typeof client.api.v1.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.events.post>[0]
            options?: Parameters<typeof client.api.v1.events.post>[1]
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
  const mutationDefaults = getPostApiV1EventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3BatchesMutationKey() {
  return ['api', '/api/v3/batches', 'POST'] as const
}

export function getPostApiV3BatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.batches.post>[0]
      options?: Parameters<typeof client.api.v3.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3BatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.batches.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v3.batches.post>[0]
            options?: Parameters<typeof client.api.v3.batches.post>[1]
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
  const mutationDefaults = getPostApiV3BatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3BatchesBatchIdItemsMutationKey() {
  return ['api', '/api/v3/batches/{batchId}/items', 'POST'] as const
}

export function getPostApiV3BatchesBatchIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.batches>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3BatchesBatchIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.batches(toValue(params)).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3BatchesBatchIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.batches>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.batches>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.batches>['items']['post']>[1]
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
  const mutationDefaults = getPostApiV3BatchesBatchIdItemsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
