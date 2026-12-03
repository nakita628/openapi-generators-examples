import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4ReportsBatchGetMutationKey() {
  return ['v4', '/v4/reports:batchGet', 'POST'] as const
}

export function getPostV4ReportsBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['reports:batchGet']['post']>[0]
      options?: Parameters<(typeof client.v4)['reports:batchGet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ReportsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['reports:batchGet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4ReportsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v4)['reports:batchGet']['post']>[0]
            options?: Parameters<(typeof client.v4)['reports:batchGet']['post']>[1]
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
    const mutationDefaults = getPostV4ReportsBatchGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV4UserActivitySearchMutationKey() {
  return ['v4', '/v4/userActivity:search', 'POST'] as const
}

export function getPostV4UserActivitySearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v4)['userActivity:search']['post']>[0]
      options?: Parameters<(typeof client.v4)['userActivity:search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserActivitySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['userActivity:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV4UserActivitySearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v4)['userActivity:search']['post']>[0]
            options?: Parameters<(typeof client.v4)['userActivity:search']['post']>[1]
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
    const mutationDefaults = getPostV4UserActivitySearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
