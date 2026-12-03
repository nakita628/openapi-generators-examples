import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV2alpha1Key() {
  return ['v2alpha1'] as const
}

export function getPostV2alpha1PipelinesRunMutationKey() {
  return ['v2alpha1', '/v2alpha1/pipelines:run', 'POST'] as const
}

export function getPostV2alpha1PipelinesRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[0]
      options?: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alpha1PipelinesRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha1['pipelines:run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alpha1PipelinesRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[0]
          options?: Parameters<(typeof client.v2alpha1)['pipelines:run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alpha1PipelinesRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2alpha1NameQueryKey(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha1', '/v2alpha1/{name}', params, keyArgs] as const
}

export function getV2alpha1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alpha1NameQueryKey>
  >({
    queryKey: getV2alpha1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
