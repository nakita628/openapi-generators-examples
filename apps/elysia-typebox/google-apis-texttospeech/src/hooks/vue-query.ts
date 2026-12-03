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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getPostV1beta1TextSynthesizeMutationKey() {
  return ['v1beta1', '/v1beta1/text:synthesize', 'POST'] as const
}

export function getPostV1beta1TextSynthesizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['text:synthesize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['text:synthesize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['text:synthesize']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['text:synthesize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1TextSynthesizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['text:synthesize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1TextSynthesize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['text:synthesize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['text:synthesize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['text:synthesize']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['text:synthesize']['post']>[1]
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
  const mutationDefaults = getPostV1beta1TextSynthesizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1VoicesQueryKey(
  options?: Parameters<typeof client.v1beta1.voices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/voices', keyArgs] as const
}

export function getV1beta1VoicesQueryOptions(
  options?: Parameters<typeof client.v1beta1.voices.get>[0],
) {
  return {
    queryKey: getV1beta1VoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Voices<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.voices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta1.voices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1beta1VoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1VoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.voices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
) {
  return ['v1beta1', '/v1beta1/{name}', toValue(params)] as const
}

export function getV1beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/operations', toValue(params), keyArgs] as const
}

export function getV1beta1NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
