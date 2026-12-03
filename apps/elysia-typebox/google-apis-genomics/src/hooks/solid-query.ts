import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostV2alpha1PipelinesRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2alpha1)['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2alpha1PipelinesRunMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createV2alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2alpha1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2alpha1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2alpha1NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2alpha1NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
