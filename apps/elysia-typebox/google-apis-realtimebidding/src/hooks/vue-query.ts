import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getV1alphaParentBiddingFunctionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/biddingFunctions', toValue(params), keyArgs] as const
}

export function getV1alphaParentBiddingFunctionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alphaParentBiddingFunctionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha(toValue(params))
        .biddingFunctions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alphaParentBiddingFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alphaParentBiddingFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['biddingFunctions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alphaParentBiddingFunctionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha(toValue(params))
          .biddingFunctions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>) {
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
      const { data, error } = await client
        .v1alpha(toValue(params))
        .biddingFunctions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alphaParentBiddingFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['biddingFunctions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alphaParentBiddingFunctionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
