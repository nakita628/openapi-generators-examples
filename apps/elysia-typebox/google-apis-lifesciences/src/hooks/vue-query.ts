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

export function getV2betaKey() {
  return ['v2beta'] as const
}

export function getV2betaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
) {
  return ['v2beta', '/v2beta/{name}', toValue(params)] as const
}

export function getV2betaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2betaNameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{name}/locations', toValue(params), keyArgs] as const
}

export function getV2betaNameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaNameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaNameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaNameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaNameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2betaNameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{name}/operations', toValue(params), keyArgs] as const
}

export function getV2betaNameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaNameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaNameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaNameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2betaParentPipelinesRunMutationKey() {
  return ['v2beta', '/v2beta/{parent}/pipelines:run', 'POST'] as const
}

export function getPostV2betaParentPipelinesRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentPipelinesRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        ['pipelines:run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2betaParentPipelinesRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[1]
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
  const mutationDefaults = getPostV2betaParentPipelinesRunMutationOptions<TError, TOnMutateResult>(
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
