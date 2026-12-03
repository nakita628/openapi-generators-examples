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

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
) {
  return ['anything', '/anything/{id}', toValue(params)] as const
}

export function getAnythingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  options?: Parameters<ReturnType<typeof client.anything>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnythingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anything(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnythingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anything(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAnythingIdMutationKey() {
  return ['anything', '/anything/{id}', 'POST'] as const
}

export function getPostAnythingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
            options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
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
  const mutationDefaults = getPostAnythingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingIdActionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
) {
  return ['anything', '/anything/{id}/{action}', toValue(params), toValue(params2)] as const
}

export function getAnythingIdActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.anything>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnythingIdActionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anything(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingIdActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.anything>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnythingIdActionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anything(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingIdActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything>>>[0]>,
) {
  return [
    'anything',
    '/anything/{id}/{action}/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnythingIdActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnythingIdActionIdQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anything(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingIdActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingIdActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnythingIdActionIdQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anything(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingIdOverrideQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
) {
  return ['anything', '/anything/{id}/override', toValue(params)] as const
}

export function getAnythingIdOverrideQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  options?: Parameters<ReturnType<typeof client.anything>['override']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnythingIdOverrideQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .anything(toValue(params))
        .override.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingIdOverride<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingIdOverrideQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['override']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnythingIdOverrideQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .anything(toValue(params))
          .override.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
