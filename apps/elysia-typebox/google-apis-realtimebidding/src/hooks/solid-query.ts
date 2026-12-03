import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getV1alphaParentBiddingFunctionsQueryKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/biddingFunctions', params, keyArgs] as const
}

export function getV1alphaParentBiddingFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaParentBiddingFunctionsQueryKey>
  >({
    queryKey: getV1alphaParentBiddingFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .biddingFunctions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1alphaParentBiddingFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1alphaParentBiddingFunctionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alphaParentBiddingFunctionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1alphaParentBiddingFunctionsMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/biddingFunctions', 'POST'] as const
}

export function getPostV1alphaParentBiddingFunctionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentBiddingFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).biddingFunctions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1alphaParentBiddingFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>[1]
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
    const mutationDefaults = getPostV1alphaParentBiddingFunctionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
