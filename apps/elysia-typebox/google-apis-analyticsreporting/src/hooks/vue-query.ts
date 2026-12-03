import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostV4ReportsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['reports:batchGet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ReportsBatchGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostV4UserActivitySearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v4)['userActivity:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserActivitySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
