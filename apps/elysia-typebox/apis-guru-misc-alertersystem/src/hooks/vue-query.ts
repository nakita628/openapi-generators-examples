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

export function getApiKey() {
  return ['api'] as const
}

export function getApiAlertLogQueryKey(
  options?: Parameters<(typeof client.api)['alert-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-log', keyArgs] as const
}

export function getApiAlertLogQueryOptions(
  options?: Parameters<(typeof client.api)['alert-log']['get']>[0],
) {
  return {
    queryKey: getApiAlertLogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-log'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAlertLogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-log'].get({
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

export function getApiAlertLogStatusCodeQueryKey(
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-log-status-code', keyArgs] as const
}

export function getApiAlertLogStatusCodeQueryOptions(
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0],
) {
  return {
    queryKey: getApiAlertLogStatusCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-log-status-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertLogStatusCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertLogStatusCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAlertLogStatusCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-log-status-code'].get({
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

export function getApiAlertLogStatusCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log-status-code']>[0]>,
) {
  return ['api', '/api/alert-log-status-code/{id}', toValue(params)] as const
}

export function getApiAlertLogStatusCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log-status-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAlertLogStatusCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-log-status-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertLogStatusCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log-status-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertLogStatusCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAlertLogStatusCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-log-status-code'](toValue(params)).get({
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

export function getApiAlertLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log']>[0]>,
) {
  return ['api', '/api/alert-log/{id}', toValue(params)] as const
}

export function getApiAlertLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAlertLogIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-log'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-log']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAlertLogIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-log'](toValue(params)).get({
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

export function getApiAlertServiceQueryKey(
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service', keyArgs] as const
}

export function getApiAlertServiceQueryOptions(
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0],
) {
  return {
    queryKey: getApiAlertServiceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-service'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertService<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertServiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-service']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAlertServiceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-service'].get({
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

export function getPostApiAlertServiceMutationKey() {
  return ['api', '/api/alert-service', 'POST'] as const
}

export function getPostApiAlertServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['alert-service']['post']>[0]
      options?: Parameters<(typeof client.api)['alert-service']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAlertServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['alert-service'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAlertService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['alert-service']['post']>[0]
            options?: Parameters<(typeof client.api)['alert-service']['post']>[1]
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
  const mutationDefaults = getPostApiAlertServiceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAlertServiceTransportCodeQueryKey(
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service-transport-code', keyArgs] as const
}

export function getApiAlertServiceTransportCodeQueryOptions(
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0],
) {
  return {
    queryKey: getApiAlertServiceTransportCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-service-transport-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertServiceTransportCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertServiceTransportCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAlertServiceTransportCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-service-transport-code'].get({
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

export function getApiAlertServiceTransportCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service-transport-code']>[0]>,
) {
  return ['api', '/api/alert-service-transport-code/{id}', toValue(params)] as const
}

export function getApiAlertServiceTransportCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service-transport-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAlertServiceTransportCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-service-transport-code'](toValue(params)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertServiceTransportCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service-transport-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertServiceTransportCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAlertServiceTransportCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-service-transport-code'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAlertServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>,
) {
  return ['api', '/api/alert-service/{id}', toValue(params)] as const
}

export function getApiAlertServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAlertServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['alert-service'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAlertServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlertServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAlertServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['alert-service'](toValue(params)).get({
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

export function getPutApiAlertServiceIdMutationKey() {
  return ['api', '/api/alert-service/{id}', 'PUT'] as const
}

export function getPutApiAlertServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAlertServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['alert-service'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['put']>[1]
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
  const mutationDefaults = getPutApiAlertServiceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAlertServiceIdMutationKey() {
  return ['api', '/api/alert-service/{id}', 'DELETE'] as const
}

export function getDeleteApiAlertServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAlertServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['alert-service'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['alert-service']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAlertServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiCreditsConsumptionQueryKey(
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/credits-consumption', keyArgs] as const
}

export function getApiCreditsConsumptionQueryOptions(
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0],
) {
  return {
    queryKey: getApiCreditsConsumptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['credits-consumption'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditsConsumption<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditsConsumptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCreditsConsumptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['credits-consumption'].get({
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

export function getApiCreditsConsumptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['credits-consumption']>[0]>,
) {
  return ['api', '/api/credits-consumption/{id}', toValue(params)] as const
}

export function getApiCreditsConsumptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['credits-consumption']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCreditsConsumptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['credits-consumption'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCreditsConsumptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['credits-consumption']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCreditsConsumptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCreditsConsumptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['credits-consumption'](toValue(params)).get({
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

export function getApiHttpMethodCodeQueryKey(
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/http-method-code', keyArgs] as const
}

export function getApiHttpMethodCodeQueryOptions(
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0],
) {
  return {
    queryKey: getApiHttpMethodCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['http-method-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHttpMethodCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiHttpMethodCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['http-method-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHttpMethodCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['http-method-code'].get({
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

export function getApiHttpMethodCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['http-method-code']>[0]>,
) {
  return ['api', '/api/http-method-code/{id}', toValue(params)] as const
}

export function getApiHttpMethodCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['http-method-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiHttpMethodCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['http-method-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHttpMethodCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['http-method-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiHttpMethodCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHttpMethodCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['http-method-code'](toValue(params)).get({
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

export function getApiMediaObjectQueryKey(
  options?: Parameters<(typeof client.api)['media-object']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media-object', keyArgs] as const
}

export function getApiMediaObjectQueryOptions(
  options?: Parameters<(typeof client.api)['media-object']['get']>[0],
) {
  return {
    queryKey: getApiMediaObjectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['media-object'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMediaObject<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMediaObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['media-object']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMediaObjectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['media-object'].get({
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

export function getPostApiMediaObjectMutationKey() {
  return ['api', '/api/media-object', 'POST'] as const
}

export function getPostApiMediaObjectMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['media-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['media-object']['post']>[0]
      options?: Parameters<(typeof client.api)['media-object']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMediaObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['media-object'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMediaObject<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['media-object']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['media-object']['post']>[0]
            options?: Parameters<(typeof client.api)['media-object']['post']>[1]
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
  const mutationDefaults = getPostApiMediaObjectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMediaObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['media-object']>[0]>,
) {
  return ['api', '/api/media-object/{id}', toValue(params)] as const
}

export function getApiMediaObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['media-object']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMediaObjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['media-object'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMediaObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['media-object']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMediaObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMediaObjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['media-object'](toValue(params)).get({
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

export function getDeleteApiMediaObjectIdMutationKey() {
  return ['api', '/api/media-object/{id}', 'DELETE'] as const
}

export function getDeleteApiMediaObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['media-object']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMediaObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['media-object'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMediaObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['media-object']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['media-object']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiMediaObjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMonitorQueryKey(options?: Parameters<typeof client.api.monitor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor', keyArgs] as const
}

export function getApiMonitorQueryOptions(options?: Parameters<typeof client.api.monitor.get>[0]) {
  return {
    queryKey: getApiMonitorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMonitorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monitor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMonitorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.monitor.get({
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

export function getPostApiMonitorMutationKey() {
  return ['api', '/api/monitor', 'POST'] as const
}

export function getPostApiMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.monitor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.monitor.post>[0]
      options?: Parameters<typeof client.api.monitor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.monitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.monitor.post>[0]
            options?: Parameters<typeof client.api.monitor.post>[1]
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
  const mutationDefaults = getPostApiMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMonitorStatusCodeQueryKey(
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-code', keyArgs] as const
}

export function getApiMonitorStatusCodeQueryOptions(
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0],
) {
  return {
    queryKey: getApiMonitorStatusCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-status-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorStatusCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorStatusCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMonitorStatusCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-status-code'].get({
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

export function getApiMonitorStatusCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-code']>[0]>,
) {
  return ['api', '/api/monitor-status-code/{id}', toValue(params)] as const
}

export function getApiMonitorStatusCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMonitorStatusCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-status-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorStatusCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorStatusCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMonitorStatusCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-status-code'](toValue(params)).get({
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

export function getApiMonitorStatusLogQueryKey(
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-log', keyArgs] as const
}

export function getApiMonitorStatusLogQueryOptions(
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0],
) {
  return {
    queryKey: getApiMonitorStatusLogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-status-log'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorStatusLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorStatusLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMonitorStatusLogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-status-log'].get({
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

export function getApiMonitorStatusLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-log']>[0]>,
) {
  return ['api', '/api/monitor-status-log/{id}', toValue(params)] as const
}

export function getApiMonitorStatusLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-log']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMonitorStatusLogIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-status-log'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorStatusLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-status-log']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorStatusLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMonitorStatusLogIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-status-log'](toValue(params)).get({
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

export function getApiMonitorTypeCodeQueryKey(
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-type-code', keyArgs] as const
}

export function getApiMonitorTypeCodeQueryOptions(
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0],
) {
  return {
    queryKey: getApiMonitorTypeCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-type-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorTypeCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorTypeCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMonitorTypeCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-type-code'].get({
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

export function getApiMonitorTypeCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-type-code']>[0]>,
) {
  return ['api', '/api/monitor-type-code/{id}', toValue(params)] as const
}

export function getApiMonitorTypeCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-type-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMonitorTypeCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['monitor-type-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorTypeCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['monitor-type-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorTypeCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMonitorTypeCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['monitor-type-code'](toValue(params)).get({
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

export function getApiMonitorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>,
) {
  return ['api', '/api/monitor/{id}', toValue(params)] as const
}

export function getApiMonitorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>,
  options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMonitorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .monitor(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonitorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonitorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMonitorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .monitor(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiMonitorIdMutationKey() {
  return ['api', '/api/monitor/{id}', 'PUT'] as const
}

export function getPutApiMonitorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.monitor>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.monitor>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMonitorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.monitor(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.monitor>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.monitor>['put']>[1]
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
  const mutationDefaults = getPutApiMonitorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiMonitorIdMutationKey() {
  return ['api', '/api/monitor/{id}', 'DELETE'] as const
}

export function getDeleteApiMonitorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMonitorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.monitor(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monitor>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.monitor>['delete']>[1]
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
  const mutationDefaults = getDeleteApiMonitorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPartitionQueryKey(options?: Parameters<typeof client.api.partition.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/partition', keyArgs] as const
}

export function getApiPartitionQueryOptions(
  options?: Parameters<typeof client.api.partition.get>[0],
) {
  return {
    queryKey: getApiPartitionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.partition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPartition<
  TData = Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPartitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.partition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPartitionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.partition.get({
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

export function getPostApiPartitionMutationKey() {
  return ['api', '/api/partition', 'POST'] as const
}

export function getPostApiPartitionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.partition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.partition.post>[0]
      options?: Parameters<typeof client.api.partition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.partition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPartition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.partition.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.partition.post>[0]
            options?: Parameters<typeof client.api.partition.post>[1]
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
  const mutationDefaults = getPostApiPartitionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPartitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>,
) {
  return ['api', '/api/partition/{id}', toValue(params)] as const
}

export function getApiPartitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>,
  options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPartitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .partition(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPartitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPartitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPartitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .partition(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPartitionIdMutationKey() {
  return ['api', '/api/partition/{id}', 'PUT'] as const
}

export function getPutApiPartitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.partition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.partition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPartitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.partition(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.partition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.partition>['put']>[1]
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
  const mutationDefaults = getPutApiPartitionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPartitionIdMutationKey() {
  return ['api', '/api/partition/{id}', 'DELETE'] as const
}

export function getDeleteApiPartitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.partition>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.partition>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPartitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.partition(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.partition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.partition>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.partition>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPartitionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPingQueryKey(options?: Parameters<typeof client.api.ping.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping', keyArgs] as const
}

export function getApiPingQueryOptions(options?: Parameters<typeof client.api.ping.get>[0]) {
  return {
    queryKey: getApiPingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPing<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ping.get({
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

export function getPostApiPingMutationKey() {
  return ['api', '/api/ping', 'POST'] as const
}

export function getPostApiPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.ping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.ping.post>[0]
      options?: Parameters<typeof client.api.ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.ping.post>[0]
            options?: Parameters<typeof client.api.ping.post>[1]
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
  const mutationDefaults = getPostApiPingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPingMethodCodeQueryKey(
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping-method-code', keyArgs] as const
}

export function getApiPingMethodCodeQueryOptions(
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0],
) {
  return {
    queryKey: getApiPingMethodCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['ping-method-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPingMethodCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPingMethodCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPingMethodCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['ping-method-code'].get({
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

export function getApiPingMethodCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ping-method-code']>[0]>,
) {
  return ['api', '/api/ping-method-code/{id}', toValue(params)] as const
}

export function getApiPingMethodCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ping-method-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPingMethodCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['ping-method-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPingMethodCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ping-method-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPingMethodCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPingMethodCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['ping-method-code'](toValue(params)).get({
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

export function getApiPingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ping>[0]>,
) {
  return ['api', '/api/ping/{id}', toValue(params)] as const
}

export function getApiPingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ping>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ping(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ping>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ping(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTeamInvitationQueryKey(
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-invitation', keyArgs] as const
}

export function getApiTeamInvitationQueryOptions(
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0],
) {
  return {
    queryKey: getApiTeamInvitationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-invitation'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamInvitation<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamInvitationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-invitation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTeamInvitationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-invitation'].get({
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

export function getPostApiTeamInvitationMutationKey() {
  return ['api', '/api/team-invitation', 'POST'] as const
}

export function getPostApiTeamInvitationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['team-invitation']['post']>[0]
      options?: Parameters<(typeof client.api)['team-invitation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTeamInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['team-invitation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTeamInvitation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['team-invitation']['post']>[0]
            options?: Parameters<(typeof client.api)['team-invitation']['post']>[1]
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
  const mutationDefaults = getPostApiTeamInvitationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTeamInvitationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-invitation']>[0]>,
) {
  return ['api', '/api/team-invitation/{id}', toValue(params)] as const
}

export function getApiTeamInvitationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-invitation']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamInvitationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-invitation'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamInvitationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-invitation']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamInvitationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamInvitationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-invitation'](toValue(params)).get({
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

export function getDeleteApiTeamInvitationIdMutationKey() {
  return ['api', '/api/team-invitation/{id}', 'DELETE'] as const
}

export function getDeleteApiTeamInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-invitation']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTeamInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['team-invitation'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTeamInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-invitation']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTeamInvitationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTeamMemberQueryKey(
  options?: Parameters<(typeof client.api)['team-member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member', keyArgs] as const
}

export function getApiTeamMemberQueryOptions(
  options?: Parameters<(typeof client.api)['team-member']['get']>[0],
) {
  return {
    queryKey: getApiTeamMemberQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-member'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamMember<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['team-member']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamMemberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTeamMemberQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-member'].get({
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

export function getApiTeamMemberRoleCodeQueryKey(
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member-role-code', keyArgs] as const
}

export function getApiTeamMemberRoleCodeQueryOptions(
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0],
) {
  return {
    queryKey: getApiTeamMemberRoleCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-member-role-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamMemberRoleCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamMemberRoleCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTeamMemberRoleCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-member-role-code'].get({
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

export function getApiTeamMemberRoleCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member-role-code']>[0]>,
) {
  return ['api', '/api/team-member-role-code/{id}', toValue(params)] as const
}

export function getApiTeamMemberRoleCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member-role-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamMemberRoleCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-member-role-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamMemberRoleCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member-role-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamMemberRoleCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamMemberRoleCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-member-role-code'](toValue(params)).get({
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

export function getApiTeamMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>,
) {
  return ['api', '/api/team-member/{id}', toValue(params)] as const
}

export function getApiTeamMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTeamMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['team-member'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTeamMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTeamMemberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTeamMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['team-member'](toValue(params)).get({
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

export function getPutApiTeamMemberIdMutationKey() {
  return ['api', '/api/team-member/{id}', 'PUT'] as const
}

export function getPutApiTeamMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTeamMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['team-member'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-member']>['put']>[1]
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
  const mutationDefaults = getPutApiTeamMemberIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTeamMemberIdMutationKey() {
  return ['api', '/api/team-member/{id}', 'DELETE'] as const
}

export function getDeleteApiTeamMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTeamMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['team-member'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['team-member']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['team-member']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTeamMemberIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTimezoneCodeQueryKey(
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/timezone-code', keyArgs] as const
}

export function getApiTimezoneCodeQueryOptions(
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0],
) {
  return {
    queryKey: getApiTimezoneCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['timezone-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTimezoneCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTimezoneCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['timezone-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTimezoneCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['timezone-code'].get({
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

export function getApiTimezoneCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['timezone-code']>[0]>,
) {
  return ['api', '/api/timezone-code/{id}', toValue(params)] as const
}

export function getApiTimezoneCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['timezone-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTimezoneCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['timezone-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTimezoneCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['timezone-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTimezoneCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTimezoneCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['timezone-code'](toValue(params)).get({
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

export function getApiTransportAlertaQueryKey(
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-alerta', keyArgs] as const
}

export function getApiTransportAlertaQueryOptions(
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0],
) {
  return {
    queryKey: getApiTransportAlertaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-alerta'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAlerta<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAlertaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportAlertaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-alerta'].get({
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

export function getPostApiTransportAlertaMutationKey() {
  return ['api', '/api/transport-alerta', 'POST'] as const
}

export function getPostApiTransportAlertaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-alerta']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-alerta']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportAlertaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-alerta'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportAlerta<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-alerta']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-alerta']['post']>[1]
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
  const mutationDefaults = getPostApiTransportAlertaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportAlertaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>,
) {
  return ['api', '/api/transport-alerta/{id}', toValue(params)] as const
}

export function getApiTransportAlertaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportAlertaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-alerta'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAlertaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAlertaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportAlertaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-alerta'](toValue(params)).get({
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

export function getPutApiTransportAlertaIdMutationKey() {
  return ['api', '/api/transport-alerta/{id}', 'PUT'] as const
}

export function getPutApiTransportAlertaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportAlertaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-alerta'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportAlertaIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportAlertaIdMutationKey() {
  return ['api', '/api/transport-alerta/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportAlertaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportAlertaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-alerta'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-alerta']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportAlertaIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportAllMySmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-all-my-sms', keyArgs] as const
}

export function getApiTransportAllMySmsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0],
) {
  return {
    queryKey: getApiTransportAllMySmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-all-my-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAllMySms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAllMySmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportAllMySmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-all-my-sms'].get({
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

export function getPostApiTransportAllMySmsMutationKey() {
  return ['api', '/api/transport-all-my-sms', 'POST'] as const
}

export function getPostApiTransportAllMySmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportAllMySmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-all-my-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportAllMySms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-all-my-sms']['post']>[1]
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
  const mutationDefaults = getPostApiTransportAllMySmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportAllMySmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>,
) {
  return ['api', '/api/transport-all-my-sms/{id}', toValue(params)] as const
}

export function getApiTransportAllMySmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportAllMySmsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-all-my-sms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAllMySmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAllMySmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportAllMySmsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-all-my-sms'](toValue(params)).get({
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

export function getPutApiTransportAllMySmsIdMutationKey() {
  return ['api', '/api/transport-all-my-sms/{id}', 'PUT'] as const
}

export function getPutApiTransportAllMySmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportAllMySmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-all-my-sms'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportAllMySmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportAllMySmsIdMutationKey() {
  return ['api', '/api/transport-all-my-sms/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportAllMySmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportAllMySmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-all-my-sms'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-all-my-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportAllMySmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportAmazonSnsQueryKey(
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-amazon-sns', keyArgs] as const
}

export function getApiTransportAmazonSnsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0],
) {
  return {
    queryKey: getApiTransportAmazonSnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-amazon-sns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAmazonSns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAmazonSnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportAmazonSnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-amazon-sns'].get({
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

export function getPostApiTransportAmazonSnsMutationKey() {
  return ['api', '/api/transport-amazon-sns', 'POST'] as const
}

export function getPostApiTransportAmazonSnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportAmazonSnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-amazon-sns'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportAmazonSns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-amazon-sns']['post']>[1]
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
  const mutationDefaults = getPostApiTransportAmazonSnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportAmazonSnsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>,
) {
  return ['api', '/api/transport-amazon-sns/{id}', toValue(params)] as const
}

export function getApiTransportAmazonSnsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportAmazonSnsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-amazon-sns'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportAmazonSnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportAmazonSnsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportAmazonSnsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-amazon-sns'](toValue(params)).get({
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

export function getPutApiTransportAmazonSnsIdMutationKey() {
  return ['api', '/api/transport-amazon-sns/{id}', 'PUT'] as const
}

export function getPutApiTransportAmazonSnsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportAmazonSnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-amazon-sns'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportAmazonSnsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportAmazonSnsIdMutationKey() {
  return ['api', '/api/transport-amazon-sns/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportAmazonSnsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportAmazonSnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-amazon-sns'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-amazon-sns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportAmazonSnsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportBandwidthQueryKey(
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-bandwidth', keyArgs] as const
}

export function getApiTransportBandwidthQueryOptions(
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0],
) {
  return {
    queryKey: getApiTransportBandwidthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-bandwidth'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportBandwidth<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportBandwidthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportBandwidthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-bandwidth'].get({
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

export function getPostApiTransportBandwidthMutationKey() {
  return ['api', '/api/transport-bandwidth', 'POST'] as const
}

export function getPostApiTransportBandwidthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-bandwidth']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-bandwidth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportBandwidthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-bandwidth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportBandwidth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-bandwidth']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-bandwidth']['post']>[1]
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
  const mutationDefaults = getPostApiTransportBandwidthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportBandwidthIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>,
) {
  return ['api', '/api/transport-bandwidth/{id}', toValue(params)] as const
}

export function getApiTransportBandwidthIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportBandwidthIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-bandwidth'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportBandwidthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportBandwidthIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportBandwidthIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-bandwidth'](toValue(params)).get({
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

export function getPutApiTransportBandwidthIdMutationKey() {
  return ['api', '/api/transport-bandwidth/{id}', 'PUT'] as const
}

export function getPutApiTransportBandwidthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportBandwidthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-bandwidth'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportBandwidthIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportBandwidthIdMutationKey() {
  return ['api', '/api/transport-bandwidth/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportBandwidthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportBandwidthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-bandwidth'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-bandwidth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-bandwidth']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportBandwidthIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportChatworkQueryKey(
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-chatwork', keyArgs] as const
}

export function getApiTransportChatworkQueryOptions(
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0],
) {
  return {
    queryKey: getApiTransportChatworkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-chatwork'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportChatwork<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportChatworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportChatworkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-chatwork'].get({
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

export function getPostApiTransportChatworkMutationKey() {
  return ['api', '/api/transport-chatwork', 'POST'] as const
}

export function getPostApiTransportChatworkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-chatwork']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-chatwork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportChatworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-chatwork'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportChatwork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-chatwork']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-chatwork']['post']>[1]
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
  const mutationDefaults = getPostApiTransportChatworkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportChatworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>,
) {
  return ['api', '/api/transport-chatwork/{id}', toValue(params)] as const
}

export function getApiTransportChatworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportChatworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-chatwork'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportChatworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportChatworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportChatworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-chatwork'](toValue(params)).get({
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

export function getPutApiTransportChatworkIdMutationKey() {
  return ['api', '/api/transport-chatwork/{id}', 'PUT'] as const
}

export function getPutApiTransportChatworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportChatworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-chatwork'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportChatworkIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportChatworkIdMutationKey() {
  return ['api', '/api/transport-chatwork/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportChatworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportChatworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-chatwork'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-chatwork']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportChatworkIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportClickSendQueryKey(
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-click-send', keyArgs] as const
}

export function getApiTransportClickSendQueryOptions(
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0],
) {
  return {
    queryKey: getApiTransportClickSendQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-click-send'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportClickSend<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportClickSendQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportClickSendQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-click-send'].get({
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

export function getPostApiTransportClickSendMutationKey() {
  return ['api', '/api/transport-click-send', 'POST'] as const
}

export function getPostApiTransportClickSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-click-send']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-click-send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportClickSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-click-send'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportClickSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-click-send']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-click-send']['post']>[1]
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
  const mutationDefaults = getPostApiTransportClickSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportClickSendIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>,
) {
  return ['api', '/api/transport-click-send/{id}', toValue(params)] as const
}

export function getApiTransportClickSendIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportClickSendIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-click-send'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportClickSendId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportClickSendIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportClickSendIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-click-send'](toValue(params)).get({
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

export function getPutApiTransportClickSendIdMutationKey() {
  return ['api', '/api/transport-click-send/{id}', 'PUT'] as const
}

export function getPutApiTransportClickSendIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportClickSendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-click-send'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportClickSendIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportClickSendIdMutationKey() {
  return ['api', '/api/transport-click-send/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportClickSendIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportClickSendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-click-send'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-click-send']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-click-send']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportClickSendIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportClickatellQueryKey(
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-clickatell', keyArgs] as const
}

export function getApiTransportClickatellQueryOptions(
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0],
) {
  return {
    queryKey: getApiTransportClickatellQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-clickatell'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportClickatell<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportClickatellQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportClickatellQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-clickatell'].get({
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

export function getPostApiTransportClickatellMutationKey() {
  return ['api', '/api/transport-clickatell', 'POST'] as const
}

export function getPostApiTransportClickatellMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-clickatell']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-clickatell']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportClickatellMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-clickatell'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportClickatell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-clickatell']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-clickatell']['post']>[1]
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
  const mutationDefaults = getPostApiTransportClickatellMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportClickatellIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>,
) {
  return ['api', '/api/transport-clickatell/{id}', toValue(params)] as const
}

export function getApiTransportClickatellIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportClickatellIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-clickatell'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportClickatellId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportClickatellIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportClickatellIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-clickatell'](toValue(params)).get({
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

export function getPutApiTransportClickatellIdMutationKey() {
  return ['api', '/api/transport-clickatell/{id}', 'PUT'] as const
}

export function getPutApiTransportClickatellIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportClickatellIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-clickatell'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportClickatellIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportClickatellIdMutationKey() {
  return ['api', '/api/transport-clickatell/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportClickatellIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportClickatellIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-clickatell'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-clickatell']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-clickatell']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportClickatellIdMutationOptions<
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

export function getApiTransportContactEveryoneQueryKey(
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-contact-everyone', keyArgs] as const
}

export function getApiTransportContactEveryoneQueryOptions(
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0],
) {
  return {
    queryKey: getApiTransportContactEveryoneQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-contact-everyone'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportContactEveryone<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportContactEveryoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportContactEveryoneQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-contact-everyone'].get({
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

export function getPostApiTransportContactEveryoneMutationKey() {
  return ['api', '/api/transport-contact-everyone', 'POST'] as const
}

export function getPostApiTransportContactEveryoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportContactEveryoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-contact-everyone'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportContactEveryone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-contact-everyone']['post']>[1]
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
  const mutationDefaults = getPostApiTransportContactEveryoneMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportContactEveryoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>,
) {
  return ['api', '/api/transport-contact-everyone/{id}', toValue(params)] as const
}

export function getApiTransportContactEveryoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportContactEveryoneIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-contact-everyone'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportContactEveryoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportContactEveryoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportContactEveryoneIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-contact-everyone'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTransportContactEveryoneIdMutationKey() {
  return ['api', '/api/transport-contact-everyone/{id}', 'PUT'] as const
}

export function getPutApiTransportContactEveryoneIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportContactEveryoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-contact-everyone'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportContactEveryoneIdMutationOptions<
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

export function getDeleteApiTransportContactEveryoneIdMutationKey() {
  return ['api', '/api/transport-contact-everyone/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportContactEveryoneIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportContactEveryoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-contact-everyone'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-contact-everyone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportContactEveryoneIdMutationOptions<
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

export function getApiTransportDiscordQueryKey(
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-discord', keyArgs] as const
}

export function getApiTransportDiscordQueryOptions(
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0],
) {
  return {
    queryKey: getApiTransportDiscordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-discord'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportDiscord<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportDiscordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-discord']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportDiscordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-discord'].get({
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

export function getPostApiTransportDiscordMutationKey() {
  return ['api', '/api/transport-discord', 'POST'] as const
}

export function getPostApiTransportDiscordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-discord']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-discord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportDiscordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-discord'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportDiscord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-discord']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-discord']['post']>[1]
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
  const mutationDefaults = getPostApiTransportDiscordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportDiscordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>,
) {
  return ['api', '/api/transport-discord/{id}', toValue(params)] as const
}

export function getApiTransportDiscordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportDiscordIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-discord'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportDiscordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportDiscordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportDiscordIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-discord'](toValue(params)).get({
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

export function getPutApiTransportDiscordIdMutationKey() {
  return ['api', '/api/transport-discord/{id}', 'PUT'] as const
}

export function getPutApiTransportDiscordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportDiscordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-discord'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportDiscordIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportDiscordIdMutationKey() {
  return ['api', '/api/transport-discord/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportDiscordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportDiscordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-discord'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-discord']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportDiscordIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportEmailQueryKey(
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-email', keyArgs] as const
}

export function getApiTransportEmailQueryOptions(
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0],
) {
  return {
    queryKey: getApiTransportEmailQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-email'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-email']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportEmailQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-email'].get({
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

export function getPostApiTransportEmailMutationKey() {
  return ['api', '/api/transport-email', 'POST'] as const
}

export function getPostApiTransportEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-email']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-email']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-email']['post']>[1]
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
  const mutationDefaults = getPostApiTransportEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportEmailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>,
) {
  return ['api', '/api/transport-email/{id}', toValue(params)] as const
}

export function getApiTransportEmailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportEmailIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-email'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEmailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportEmailIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-email'](toValue(params)).get({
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

export function getPutApiTransportEmailIdMutationKey() {
  return ['api', '/api/transport-email/{id}', 'PUT'] as const
}

export function getPutApiTransportEmailIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportEmailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-email'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportEmailIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportEmailIdMutationKey() {
  return ['api', '/api/transport-email/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportEmailIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportEmailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-email'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-email']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportEmailIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportEngagespotQueryKey(
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-engagespot', keyArgs] as const
}

export function getApiTransportEngagespotQueryOptions(
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0],
) {
  return {
    queryKey: getApiTransportEngagespotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-engagespot'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEngagespot<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEngagespotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportEngagespotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-engagespot'].get({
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

export function getPostApiTransportEngagespotMutationKey() {
  return ['api', '/api/transport-engagespot', 'POST'] as const
}

export function getPostApiTransportEngagespotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-engagespot']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-engagespot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportEngagespotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-engagespot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportEngagespot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-engagespot']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-engagespot']['post']>[1]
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
  const mutationDefaults = getPostApiTransportEngagespotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportEngagespotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>,
) {
  return ['api', '/api/transport-engagespot/{id}', toValue(params)] as const
}

export function getApiTransportEngagespotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportEngagespotIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-engagespot'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEngagespotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEngagespotIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportEngagespotIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-engagespot'](toValue(params)).get({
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

export function getPutApiTransportEngagespotIdMutationKey() {
  return ['api', '/api/transport-engagespot/{id}', 'PUT'] as const
}

export function getPutApiTransportEngagespotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportEngagespotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-engagespot'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportEngagespotIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportEngagespotIdMutationKey() {
  return ['api', '/api/transport-engagespot/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportEngagespotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportEngagespotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-engagespot'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-engagespot']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-engagespot']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportEngagespotIdMutationOptions<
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

export function getApiTransportEsendexQueryKey(
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-esendex', keyArgs] as const
}

export function getApiTransportEsendexQueryOptions(
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0],
) {
  return {
    queryKey: getApiTransportEsendexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-esendex'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEsendex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEsendexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportEsendexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-esendex'].get({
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

export function getPostApiTransportEsendexMutationKey() {
  return ['api', '/api/transport-esendex', 'POST'] as const
}

export function getPostApiTransportEsendexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-esendex']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-esendex']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportEsendexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-esendex'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportEsendex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-esendex']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-esendex']['post']>[1]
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
  const mutationDefaults = getPostApiTransportEsendexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportEsendexIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>,
) {
  return ['api', '/api/transport-esendex/{id}', toValue(params)] as const
}

export function getApiTransportEsendexIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportEsendexIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-esendex'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportEsendexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportEsendexIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportEsendexIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-esendex'](toValue(params)).get({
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

export function getPutApiTransportEsendexIdMutationKey() {
  return ['api', '/api/transport-esendex/{id}', 'PUT'] as const
}

export function getPutApiTransportEsendexIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportEsendexIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-esendex'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportEsendexIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportEsendexIdMutationKey() {
  return ['api', '/api/transport-esendex/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportEsendexIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportEsendexIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-esendex'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-esendex']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportEsendexIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportExpoQueryKey(
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-expo', keyArgs] as const
}

export function getApiTransportExpoQueryOptions(
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0],
) {
  return {
    queryKey: getApiTransportExpoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-expo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportExpo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportExpoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-expo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportExpoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-expo'].get({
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

export function getPostApiTransportExpoMutationKey() {
  return ['api', '/api/transport-expo', 'POST'] as const
}

export function getPostApiTransportExpoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-expo']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-expo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportExpoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-expo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportExpo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-expo']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-expo']['post']>[1]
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
  const mutationDefaults = getPostApiTransportExpoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportExpoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>,
) {
  return ['api', '/api/transport-expo/{id}', toValue(params)] as const
}

export function getApiTransportExpoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportExpoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-expo'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportExpoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportExpoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportExpoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-expo'](toValue(params)).get({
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

export function getPutApiTransportExpoIdMutationKey() {
  return ['api', '/api/transport-expo/{id}', 'PUT'] as const
}

export function getPutApiTransportExpoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportExpoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-expo'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportExpoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportExpoIdMutationKey() {
  return ['api', '/api/transport-expo/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportExpoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportExpoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-expo'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-expo']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportExpoIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportFirebaseQueryKey(
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-firebase', keyArgs] as const
}

export function getApiTransportFirebaseQueryOptions(
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0],
) {
  return {
    queryKey: getApiTransportFirebaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-firebase'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFirebase<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFirebaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportFirebaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-firebase'].get({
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

export function getPostApiTransportFirebaseMutationKey() {
  return ['api', '/api/transport-firebase', 'POST'] as const
}

export function getPostApiTransportFirebaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-firebase']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-firebase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportFirebaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-firebase'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportFirebase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-firebase']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-firebase']['post']>[1]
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
  const mutationDefaults = getPostApiTransportFirebaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportFirebaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>,
) {
  return ['api', '/api/transport-firebase/{id}', toValue(params)] as const
}

export function getApiTransportFirebaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportFirebaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-firebase'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFirebaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFirebaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportFirebaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-firebase'](toValue(params)).get({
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

export function getPutApiTransportFirebaseIdMutationKey() {
  return ['api', '/api/transport-firebase/{id}', 'PUT'] as const
}

export function getPutApiTransportFirebaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportFirebaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-firebase'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportFirebaseIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportFirebaseIdMutationKey() {
  return ['api', '/api/transport-firebase/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportFirebaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportFirebaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-firebase'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-firebase']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportFirebaseIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportFortySixElksQueryKey(
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-forty-six-elks', keyArgs] as const
}

export function getApiTransportFortySixElksQueryOptions(
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0],
) {
  return {
    queryKey: getApiTransportFortySixElksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-forty-six-elks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFortySixElks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFortySixElksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportFortySixElksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-forty-six-elks'].get({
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

export function getPostApiTransportFortySixElksMutationKey() {
  return ['api', '/api/transport-forty-six-elks', 'POST'] as const
}

export function getPostApiTransportFortySixElksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportFortySixElksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-forty-six-elks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportFortySixElks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-forty-six-elks']['post']>[1]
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
  const mutationDefaults = getPostApiTransportFortySixElksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportFortySixElksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>,
) {
  return ['api', '/api/transport-forty-six-elks/{id}', toValue(params)] as const
}

export function getApiTransportFortySixElksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportFortySixElksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-forty-six-elks'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFortySixElksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFortySixElksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportFortySixElksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-forty-six-elks'](toValue(params)).get({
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

export function getPutApiTransportFortySixElksIdMutationKey() {
  return ['api', '/api/transport-forty-six-elks/{id}', 'PUT'] as const
}

export function getPutApiTransportFortySixElksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportFortySixElksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-forty-six-elks'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportFortySixElksIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportFortySixElksIdMutationKey() {
  return ['api', '/api/transport-forty-six-elks/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportFortySixElksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportFortySixElksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-forty-six-elks'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-forty-six-elks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportFortySixElksIdMutationOptions<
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

export function getApiTransportFreeMobileQueryKey(
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-free-mobile', keyArgs] as const
}

export function getApiTransportFreeMobileQueryOptions(
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0],
) {
  return {
    queryKey: getApiTransportFreeMobileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-free-mobile'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFreeMobile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFreeMobileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportFreeMobileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-free-mobile'].get({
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

export function getPostApiTransportFreeMobileMutationKey() {
  return ['api', '/api/transport-free-mobile', 'POST'] as const
}

export function getPostApiTransportFreeMobileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-free-mobile']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-free-mobile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportFreeMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-free-mobile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportFreeMobile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-free-mobile']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-free-mobile']['post']>[1]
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
  const mutationDefaults = getPostApiTransportFreeMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportFreeMobileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>,
) {
  return ['api', '/api/transport-free-mobile/{id}', toValue(params)] as const
}

export function getApiTransportFreeMobileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportFreeMobileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-free-mobile'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFreeMobileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFreeMobileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportFreeMobileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-free-mobile'](toValue(params)).get({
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

export function getPutApiTransportFreeMobileIdMutationKey() {
  return ['api', '/api/transport-free-mobile/{id}', 'PUT'] as const
}

export function getPutApiTransportFreeMobileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportFreeMobileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-free-mobile'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportFreeMobileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportFreeMobileIdMutationKey() {
  return ['api', '/api/transport-free-mobile/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportFreeMobileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportFreeMobileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-free-mobile'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-free-mobile']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-free-mobile']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportFreeMobileIdMutationOptions<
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

export function getApiTransportFreshdeskQueryKey(
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-freshdesk', keyArgs] as const
}

export function getApiTransportFreshdeskQueryOptions(
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0],
) {
  return {
    queryKey: getApiTransportFreshdeskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-freshdesk'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFreshdesk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFreshdeskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportFreshdeskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-freshdesk'].get({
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

export function getPostApiTransportFreshdeskMutationKey() {
  return ['api', '/api/transport-freshdesk', 'POST'] as const
}

export function getPostApiTransportFreshdeskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-freshdesk']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-freshdesk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportFreshdeskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-freshdesk'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportFreshdesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-freshdesk']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-freshdesk']['post']>[1]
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
  const mutationDefaults = getPostApiTransportFreshdeskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportFreshdeskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>,
) {
  return ['api', '/api/transport-freshdesk/{id}', toValue(params)] as const
}

export function getApiTransportFreshdeskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportFreshdeskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-freshdesk'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportFreshdeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportFreshdeskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportFreshdeskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-freshdesk'](toValue(params)).get({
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

export function getPutApiTransportFreshdeskIdMutationKey() {
  return ['api', '/api/transport-freshdesk/{id}', 'PUT'] as const
}

export function getPutApiTransportFreshdeskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportFreshdeskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-freshdesk'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportFreshdeskIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportFreshdeskIdMutationKey() {
  return ['api', '/api/transport-freshdesk/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportFreshdeskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportFreshdeskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-freshdesk'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-freshdesk']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-freshdesk']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportFreshdeskIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportGatewayApiQueryKey(
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gateway-api', keyArgs] as const
}

export function getApiTransportGatewayApiQueryOptions(
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0],
) {
  return {
    queryKey: getApiTransportGatewayApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gateway-api'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGatewayApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGatewayApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportGatewayApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gateway-api'].get({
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

export function getPostApiTransportGatewayApiMutationKey() {
  return ['api', '/api/transport-gateway-api', 'POST'] as const
}

export function getPostApiTransportGatewayApiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-gateway-api']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gateway-api']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportGatewayApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gateway-api'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportGatewayApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-gateway-api']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gateway-api']['post']>[1]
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
  const mutationDefaults = getPostApiTransportGatewayApiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportGatewayApiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>,
) {
  return ['api', '/api/transport-gateway-api/{id}', toValue(params)] as const
}

export function getApiTransportGatewayApiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportGatewayApiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gateway-api'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGatewayApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGatewayApiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportGatewayApiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gateway-api'](toValue(params)).get({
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

export function getPutApiTransportGatewayApiIdMutationKey() {
  return ['api', '/api/transport-gateway-api/{id}', 'PUT'] as const
}

export function getPutApiTransportGatewayApiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportGatewayApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gateway-api'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportGatewayApiIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportGatewayApiIdMutationKey() {
  return ['api', '/api/transport-gateway-api/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportGatewayApiIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportGatewayApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gateway-api'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gateway-api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-gateway-api']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportGatewayApiIdMutationOptions<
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

export function getApiTransportGitterQueryKey(
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gitter', keyArgs] as const
}

export function getApiTransportGitterQueryOptions(
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0],
) {
  return {
    queryKey: getApiTransportGitterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gitter'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGitter<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGitterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportGitterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gitter'].get({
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

export function getPostApiTransportGitterMutationKey() {
  return ['api', '/api/transport-gitter', 'POST'] as const
}

export function getPostApiTransportGitterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-gitter']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gitter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportGitterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gitter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportGitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-gitter']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gitter']['post']>[1]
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
  const mutationDefaults = getPostApiTransportGitterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportGitterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>,
) {
  return ['api', '/api/transport-gitter/{id}', toValue(params)] as const
}

export function getApiTransportGitterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportGitterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gitter'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGitterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGitterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportGitterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gitter'](toValue(params)).get({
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

export function getPutApiTransportGitterIdMutationKey() {
  return ['api', '/api/transport-gitter/{id}', 'PUT'] as const
}

export function getPutApiTransportGitterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportGitterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gitter'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportGitterIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportGitterIdMutationKey() {
  return ['api', '/api/transport-gitter/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportGitterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportGitterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gitter'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gitter']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportGitterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportGoogleChatQueryKey(
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-google-chat', keyArgs] as const
}

export function getApiTransportGoogleChatQueryOptions(
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0],
) {
  return {
    queryKey: getApiTransportGoogleChatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-google-chat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGoogleChat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGoogleChatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportGoogleChatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-google-chat'].get({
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

export function getPostApiTransportGoogleChatMutationKey() {
  return ['api', '/api/transport-google-chat', 'POST'] as const
}

export function getPostApiTransportGoogleChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-google-chat']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-google-chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportGoogleChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-google-chat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportGoogleChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-google-chat']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-google-chat']['post']>[1]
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
  const mutationDefaults = getPostApiTransportGoogleChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportGoogleChatIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>,
) {
  return ['api', '/api/transport-google-chat/{id}', toValue(params)] as const
}

export function getApiTransportGoogleChatIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportGoogleChatIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-google-chat'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGoogleChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGoogleChatIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportGoogleChatIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-google-chat'](toValue(params)).get({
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

export function getPutApiTransportGoogleChatIdMutationKey() {
  return ['api', '/api/transport-google-chat/{id}', 'PUT'] as const
}

export function getPutApiTransportGoogleChatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportGoogleChatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-google-chat'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportGoogleChatIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportGoogleChatIdMutationKey() {
  return ['api', '/api/transport-google-chat/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportGoogleChatIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportGoogleChatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-google-chat'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-google-chat']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-google-chat']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportGoogleChatIdMutationOptions<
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

export function getApiTransportGotifyQueryKey(
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gotify', keyArgs] as const
}

export function getApiTransportGotifyQueryOptions(
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0],
) {
  return {
    queryKey: getApiTransportGotifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gotify'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGotify<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGotifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportGotifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gotify'].get({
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

export function getPostApiTransportGotifyMutationKey() {
  return ['api', '/api/transport-gotify', 'POST'] as const
}

export function getPostApiTransportGotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-gotify']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-gotify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportGotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gotify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportGotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-gotify']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-gotify']['post']>[1]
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
  const mutationDefaults = getPostApiTransportGotifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportGotifyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>,
) {
  return ['api', '/api/transport-gotify/{id}', toValue(params)] as const
}

export function getApiTransportGotifyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportGotifyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-gotify'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportGotifyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportGotifyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportGotifyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-gotify'](toValue(params)).get({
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

export function getPutApiTransportGotifyIdMutationKey() {
  return ['api', '/api/transport-gotify/{id}', 'PUT'] as const
}

export function getPutApiTransportGotifyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportGotifyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gotify'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportGotifyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportGotifyIdMutationKey() {
  return ['api', '/api/transport-gotify/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportGotifyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportGotifyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-gotify'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-gotify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportGotifyIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportHelpScoutQueryKey(
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-help-scout', keyArgs] as const
}

export function getApiTransportHelpScoutQueryOptions(
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0],
) {
  return {
    queryKey: getApiTransportHelpScoutQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-help-scout'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportHelpScout<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportHelpScoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportHelpScoutQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-help-scout'].get({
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

export function getPostApiTransportHelpScoutMutationKey() {
  return ['api', '/api/transport-help-scout', 'POST'] as const
}

export function getPostApiTransportHelpScoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-help-scout']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-help-scout']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportHelpScoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-help-scout'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportHelpScout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-help-scout']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-help-scout']['post']>[1]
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
  const mutationDefaults = getPostApiTransportHelpScoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportHelpScoutIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>,
) {
  return ['api', '/api/transport-help-scout/{id}', toValue(params)] as const
}

export function getApiTransportHelpScoutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportHelpScoutIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-help-scout'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportHelpScoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportHelpScoutIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportHelpScoutIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-help-scout'](toValue(params)).get({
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

export function getPutApiTransportHelpScoutIdMutationKey() {
  return ['api', '/api/transport-help-scout/{id}', 'PUT'] as const
}

export function getPutApiTransportHelpScoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportHelpScoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-help-scout'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportHelpScoutIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportHelpScoutIdMutationKey() {
  return ['api', '/api/transport-help-scout/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportHelpScoutIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportHelpScoutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-help-scout'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-help-scout']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-help-scout']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportHelpScoutIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportInfobipQueryKey(
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-infobip', keyArgs] as const
}

export function getApiTransportInfobipQueryOptions(
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0],
) {
  return {
    queryKey: getApiTransportInfobipQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-infobip'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportInfobip<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportInfobipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportInfobipQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-infobip'].get({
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

export function getPostApiTransportInfobipMutationKey() {
  return ['api', '/api/transport-infobip', 'POST'] as const
}

export function getPostApiTransportInfobipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-infobip']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-infobip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportInfobipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-infobip'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportInfobip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-infobip']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-infobip']['post']>[1]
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
  const mutationDefaults = getPostApiTransportInfobipMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportInfobipIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>,
) {
  return ['api', '/api/transport-infobip/{id}', toValue(params)] as const
}

export function getApiTransportInfobipIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportInfobipIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-infobip'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportInfobipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportInfobipIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportInfobipIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-infobip'](toValue(params)).get({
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

export function getPutApiTransportInfobipIdMutationKey() {
  return ['api', '/api/transport-infobip/{id}', 'PUT'] as const
}

export function getPutApiTransportInfobipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportInfobipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-infobip'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportInfobipIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportInfobipIdMutationKey() {
  return ['api', '/api/transport-infobip/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportInfobipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportInfobipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-infobip'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-infobip']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportInfobipIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportIqsmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-iqsms', keyArgs] as const
}

export function getApiTransportIqsmsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0],
) {
  return {
    queryKey: getApiTransportIqsmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-iqsms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportIqsms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportIqsmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportIqsmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-iqsms'].get({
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

export function getPostApiTransportIqsmsMutationKey() {
  return ['api', '/api/transport-iqsms', 'POST'] as const
}

export function getPostApiTransportIqsmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-iqsms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-iqsms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportIqsmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-iqsms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportIqsms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-iqsms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-iqsms']['post']>[1]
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
  const mutationDefaults = getPostApiTransportIqsmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportIqsmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>,
) {
  return ['api', '/api/transport-iqsms/{id}', toValue(params)] as const
}

export function getApiTransportIqsmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportIqsmsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-iqsms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportIqsmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportIqsmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportIqsmsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-iqsms'](toValue(params)).get({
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

export function getPutApiTransportIqsmsIdMutationKey() {
  return ['api', '/api/transport-iqsms/{id}', 'PUT'] as const
}

export function getPutApiTransportIqsmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportIqsmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-iqsms'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportIqsmsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportIqsmsIdMutationKey() {
  return ['api', '/api/transport-iqsms/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportIqsmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportIqsmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-iqsms'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-iqsms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportIqsmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportKazInfoTehQueryKey(
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-kaz-info-teh', keyArgs] as const
}

export function getApiTransportKazInfoTehQueryOptions(
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0],
) {
  return {
    queryKey: getApiTransportKazInfoTehQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-kaz-info-teh'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportKazInfoTeh<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportKazInfoTehQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportKazInfoTehQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-kaz-info-teh'].get({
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

export function getPostApiTransportKazInfoTehMutationKey() {
  return ['api', '/api/transport-kaz-info-teh', 'POST'] as const
}

export function getPostApiTransportKazInfoTehMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportKazInfoTehMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-kaz-info-teh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportKazInfoTeh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['post']>[1]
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
  const mutationDefaults = getPostApiTransportKazInfoTehMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportKazInfoTehIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>,
) {
  return ['api', '/api/transport-kaz-info-teh/{id}', toValue(params)] as const
}

export function getApiTransportKazInfoTehIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportKazInfoTehIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-kaz-info-teh'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportKazInfoTehId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportKazInfoTehIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportKazInfoTehIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-kaz-info-teh'](toValue(params)).get({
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

export function getPutApiTransportKazInfoTehIdMutationKey() {
  return ['api', '/api/transport-kaz-info-teh/{id}', 'PUT'] as const
}

export function getPutApiTransportKazInfoTehIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportKazInfoTehIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-kaz-info-teh'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportKazInfoTehIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportKazInfoTehIdMutationKey() {
  return ['api', '/api/transport-kaz-info-teh/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportKazInfoTehIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportKazInfoTehIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-kaz-info-teh'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportKazInfoTehIdMutationOptions<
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

export function getApiTransportLightSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-light-sms', keyArgs] as const
}

export function getApiTransportLightSmsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0],
) {
  return {
    queryKey: getApiTransportLightSmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-light-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLightSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLightSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportLightSmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-light-sms'].get({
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

export function getPostApiTransportLightSmsMutationKey() {
  return ['api', '/api/transport-light-sms', 'POST'] as const
}

export function getPostApiTransportLightSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-light-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-light-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportLightSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-light-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportLightSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-light-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-light-sms']['post']>[1]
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
  const mutationDefaults = getPostApiTransportLightSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportLightSmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>,
) {
  return ['api', '/api/transport-light-sms/{id}', toValue(params)] as const
}

export function getApiTransportLightSmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportLightSmsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-light-sms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLightSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLightSmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportLightSmsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-light-sms'](toValue(params)).get({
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

export function getPutApiTransportLightSmsIdMutationKey() {
  return ['api', '/api/transport-light-sms/{id}', 'PUT'] as const
}

export function getPutApiTransportLightSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportLightSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-light-sms'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportLightSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportLightSmsIdMutationKey() {
  return ['api', '/api/transport-light-sms/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportLightSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportLightSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-light-sms'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-light-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-light-sms']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportLightSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportLineNotifyQueryKey(
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-line-notify', keyArgs] as const
}

export function getApiTransportLineNotifyQueryOptions(
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0],
) {
  return {
    queryKey: getApiTransportLineNotifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-line-notify'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLineNotify<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLineNotifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportLineNotifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-line-notify'].get({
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

export function getPostApiTransportLineNotifyMutationKey() {
  return ['api', '/api/transport-line-notify', 'POST'] as const
}

export function getPostApiTransportLineNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-line-notify']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-line-notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportLineNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-line-notify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportLineNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-line-notify']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-line-notify']['post']>[1]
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
  const mutationDefaults = getPostApiTransportLineNotifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportLineNotifyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>,
) {
  return ['api', '/api/transport-line-notify/{id}', toValue(params)] as const
}

export function getApiTransportLineNotifyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportLineNotifyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-line-notify'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLineNotifyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLineNotifyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportLineNotifyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-line-notify'](toValue(params)).get({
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

export function getPutApiTransportLineNotifyIdMutationKey() {
  return ['api', '/api/transport-line-notify/{id}', 'PUT'] as const
}

export function getPutApiTransportLineNotifyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportLineNotifyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-line-notify'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportLineNotifyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportLineNotifyIdMutationKey() {
  return ['api', '/api/transport-line-notify/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportLineNotifyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportLineNotifyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-line-notify'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-line-notify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-line-notify']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportLineNotifyIdMutationOptions<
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

export function getApiTransportLinkedInQueryKey(
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-linked-in', keyArgs] as const
}

export function getApiTransportLinkedInQueryOptions(
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0],
) {
  return {
    queryKey: getApiTransportLinkedInQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-linked-in'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLinkedIn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLinkedInQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportLinkedInQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-linked-in'].get({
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

export function getPostApiTransportLinkedInMutationKey() {
  return ['api', '/api/transport-linked-in', 'POST'] as const
}

export function getPostApiTransportLinkedInMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-linked-in']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-linked-in']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportLinkedInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-linked-in'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportLinkedIn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-linked-in']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-linked-in']['post']>[1]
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
  const mutationDefaults = getPostApiTransportLinkedInMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportLinkedInIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>,
) {
  return ['api', '/api/transport-linked-in/{id}', toValue(params)] as const
}

export function getApiTransportLinkedInIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportLinkedInIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-linked-in'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportLinkedInId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportLinkedInIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportLinkedInIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-linked-in'](toValue(params)).get({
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

export function getPutApiTransportLinkedInIdMutationKey() {
  return ['api', '/api/transport-linked-in/{id}', 'PUT'] as const
}

export function getPutApiTransportLinkedInIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportLinkedInIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-linked-in'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportLinkedInIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportLinkedInIdMutationKey() {
  return ['api', '/api/transport-linked-in/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportLinkedInIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportLinkedInIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-linked-in'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-linked-in']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-linked-in']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportLinkedInIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportMailjetQueryKey(
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mailjet', keyArgs] as const
}

export function getApiTransportMailjetQueryOptions(
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0],
) {
  return {
    queryKey: getApiTransportMailjetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mailjet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMailjet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMailjetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMailjetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mailjet'].get({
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

export function getPostApiTransportMailjetMutationKey() {
  return ['api', '/api/transport-mailjet', 'POST'] as const
}

export function getPostApiTransportMailjetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-mailjet']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mailjet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMailjetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mailjet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMailjet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-mailjet']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mailjet']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMailjetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMailjetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>,
) {
  return ['api', '/api/transport-mailjet/{id}', toValue(params)] as const
}

export function getApiTransportMailjetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMailjetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mailjet'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMailjetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMailjetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMailjetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mailjet'](toValue(params)).get({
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

export function getPutApiTransportMailjetIdMutationKey() {
  return ['api', '/api/transport-mailjet/{id}', 'PUT'] as const
}

export function getPutApiTransportMailjetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMailjetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mailjet'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportMailjetIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMailjetIdMutationKey() {
  return ['api', '/api/transport-mailjet/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMailjetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMailjetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mailjet'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mailjet']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportMailjetIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportMastodonQueryKey(
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mastodon', keyArgs] as const
}

export function getApiTransportMastodonQueryOptions(
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0],
) {
  return {
    queryKey: getApiTransportMastodonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mastodon'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMastodon<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMastodonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMastodonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mastodon'].get({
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

export function getPostApiTransportMastodonMutationKey() {
  return ['api', '/api/transport-mastodon', 'POST'] as const
}

export function getPostApiTransportMastodonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-mastodon']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mastodon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMastodonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mastodon'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMastodon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-mastodon']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mastodon']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMastodonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMastodonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>,
) {
  return ['api', '/api/transport-mastodon/{id}', toValue(params)] as const
}

export function getApiTransportMastodonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMastodonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mastodon'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMastodonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMastodonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMastodonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mastodon'](toValue(params)).get({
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

export function getPutApiTransportMastodonIdMutationKey() {
  return ['api', '/api/transport-mastodon/{id}', 'PUT'] as const
}

export function getPutApiTransportMastodonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMastodonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mastodon'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportMastodonIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMastodonIdMutationKey() {
  return ['api', '/api/transport-mastodon/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMastodonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMastodonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mastodon'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mastodon']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportMastodonIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportMattermostQueryKey(
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mattermost', keyArgs] as const
}

export function getApiTransportMattermostQueryOptions(
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0],
) {
  return {
    queryKey: getApiTransportMattermostQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mattermost'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMattermost<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMattermostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMattermostQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mattermost'].get({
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

export function getPostApiTransportMattermostMutationKey() {
  return ['api', '/api/transport-mattermost', 'POST'] as const
}

export function getPostApiTransportMattermostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-mattermost']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mattermost']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMattermostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mattermost'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMattermost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-mattermost']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mattermost']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMattermostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMattermostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>,
) {
  return ['api', '/api/transport-mattermost/{id}', toValue(params)] as const
}

export function getApiTransportMattermostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMattermostIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mattermost'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMattermostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMattermostIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMattermostIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mattermost'](toValue(params)).get({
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

export function getPutApiTransportMattermostIdMutationKey() {
  return ['api', '/api/transport-mattermost/{id}', 'PUT'] as const
}

export function getPutApiTransportMattermostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMattermostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mattermost'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportMattermostIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMattermostIdMutationKey() {
  return ['api', '/api/transport-mattermost/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMattermostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMattermostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mattermost'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mattermost']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-mattermost']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportMattermostIdMutationOptions<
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

export function getApiTransportMercureQueryKey(
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mercure', keyArgs] as const
}

export function getApiTransportMercureQueryOptions(
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0],
) {
  return {
    queryKey: getApiTransportMercureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mercure'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMercure<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMercureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMercureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mercure'].get({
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

export function getPostApiTransportMercureMutationKey() {
  return ['api', '/api/transport-mercure', 'POST'] as const
}

export function getPostApiTransportMercureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-mercure']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mercure']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMercureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mercure'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-mercure']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mercure']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMercureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMercureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>,
) {
  return ['api', '/api/transport-mercure/{id}', toValue(params)] as const
}

export function getApiTransportMercureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMercureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mercure'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMercureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMercureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMercureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mercure'](toValue(params)).get({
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

export function getPutApiTransportMercureIdMutationKey() {
  return ['api', '/api/transport-mercure/{id}', 'PUT'] as const
}

export function getPutApiTransportMercureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMercureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mercure'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportMercureIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMercureIdMutationKey() {
  return ['api', '/api/transport-mercure/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMercureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMercureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mercure'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mercure']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportMercureIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportMessageBirdQueryKey(
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-bird', keyArgs] as const
}

export function getApiTransportMessageBirdQueryOptions(
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0],
) {
  return {
    queryKey: getApiTransportMessageBirdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-message-bird'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMessageBird<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMessageBirdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMessageBirdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-message-bird'].get({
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

export function getPostApiTransportMessageBirdMutationKey() {
  return ['api', '/api/transport-message-bird', 'POST'] as const
}

export function getPostApiTransportMessageBirdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-message-bird']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-message-bird']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMessageBirdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-bird'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMessageBird<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-message-bird']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-message-bird']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMessageBirdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMessageBirdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>,
) {
  return ['api', '/api/transport-message-bird/{id}', toValue(params)] as const
}

export function getApiTransportMessageBirdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMessageBirdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-message-bird'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMessageBirdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMessageBirdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMessageBirdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-message-bird'](toValue(params)).get({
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

export function getPutApiTransportMessageBirdIdMutationKey() {
  return ['api', '/api/transport-message-bird/{id}', 'PUT'] as const
}

export function getPutApiTransportMessageBirdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMessageBirdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-bird'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportMessageBirdIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMessageBirdIdMutationKey() {
  return ['api', '/api/transport-message-bird/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMessageBirdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMessageBirdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-bird'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-bird']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-bird']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportMessageBirdIdMutationOptions<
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

export function getApiTransportMessageMediaQueryKey(
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-media', keyArgs] as const
}

export function getApiTransportMessageMediaQueryOptions(
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0],
) {
  return {
    queryKey: getApiTransportMessageMediaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-message-media'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMessageMedia<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMessageMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMessageMediaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-message-media'].get({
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

export function getPostApiTransportMessageMediaMutationKey() {
  return ['api', '/api/transport-message-media', 'POST'] as const
}

export function getPostApiTransportMessageMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-message-media']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-message-media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMessageMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-media'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMessageMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-message-media']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-message-media']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMessageMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMessageMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>,
) {
  return ['api', '/api/transport-message-media/{id}', toValue(params)] as const
}

export function getApiTransportMessageMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMessageMediaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-message-media'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMessageMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMessageMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMessageMediaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-message-media'](toValue(params)).get({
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

export function getPutApiTransportMessageMediaIdMutationKey() {
  return ['api', '/api/transport-message-media/{id}', 'PUT'] as const
}

export function getPutApiTransportMessageMediaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMessageMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-media'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportMessageMediaIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportMessageMediaIdMutationKey() {
  return ['api', '/api/transport-message-media/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMessageMediaIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMessageMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-message-media'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-message-media']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-message-media']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportMessageMediaIdMutationOptions<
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

export function getApiTransportMicrosoftTeamsQueryKey(
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-microsoft-teams', keyArgs] as const
}

export function getApiTransportMicrosoftTeamsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0],
) {
  return {
    queryKey: getApiTransportMicrosoftTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-microsoft-teams'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMicrosoftTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMicrosoftTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMicrosoftTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-microsoft-teams'].get({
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

export function getPostApiTransportMicrosoftTeamsMutationKey() {
  return ['api', '/api/transport-microsoft-teams', 'POST'] as const
}

export function getPostApiTransportMicrosoftTeamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMicrosoftTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-microsoft-teams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMicrosoftTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-microsoft-teams']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMicrosoftTeamsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMicrosoftTeamsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>,
) {
  return ['api', '/api/transport-microsoft-teams/{id}', toValue(params)] as const
}

export function getApiTransportMicrosoftTeamsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMicrosoftTeamsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-microsoft-teams'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMicrosoftTeamsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMicrosoftTeamsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMicrosoftTeamsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-microsoft-teams'](toValue(params)).get({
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

export function getPutApiTransportMicrosoftTeamsIdMutationKey() {
  return ['api', '/api/transport-microsoft-teams/{id}', 'PUT'] as const
}

export function getPutApiTransportMicrosoftTeamsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMicrosoftTeamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-microsoft-teams'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportMicrosoftTeamsIdMutationOptions<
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

export function getDeleteApiTransportMicrosoftTeamsIdMutationKey() {
  return ['api', '/api/transport-microsoft-teams/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMicrosoftTeamsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMicrosoftTeamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-microsoft-teams'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-microsoft-teams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportMicrosoftTeamsIdMutationOptions<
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

export function getApiTransportMobytQueryKey(
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mobyt', keyArgs] as const
}

export function getApiTransportMobytQueryOptions(
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0],
) {
  return {
    queryKey: getApiTransportMobytQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mobyt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMobyt<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMobytQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportMobytQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mobyt'].get({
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

export function getPostApiTransportMobytMutationKey() {
  return ['api', '/api/transport-mobyt', 'POST'] as const
}

export function getPostApiTransportMobytMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-mobyt']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-mobyt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportMobytMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mobyt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportMobyt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-mobyt']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-mobyt']['post']>[1]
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
  const mutationDefaults = getPostApiTransportMobytMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportMobytIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>,
) {
  return ['api', '/api/transport-mobyt/{id}', toValue(params)] as const
}

export function getApiTransportMobytIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportMobytIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-mobyt'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportMobytId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportMobytIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportMobytIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-mobyt'](toValue(params)).get({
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

export function getPutApiTransportMobytIdMutationKey() {
  return ['api', '/api/transport-mobyt/{id}', 'PUT'] as const
}

export function getPutApiTransportMobytIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportMobytIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mobyt'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportMobytIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportMobytIdMutationKey() {
  return ['api', '/api/transport-mobyt/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportMobytIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportMobytIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-mobyt'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-mobyt']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportMobytIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportOctopushQueryKey(
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-octopush', keyArgs] as const
}

export function getApiTransportOctopushQueryOptions(
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0],
) {
  return {
    queryKey: getApiTransportOctopushQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-octopush'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOctopush<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOctopushQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportOctopushQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-octopush'].get({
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

export function getPostApiTransportOctopushMutationKey() {
  return ['api', '/api/transport-octopush', 'POST'] as const
}

export function getPostApiTransportOctopushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-octopush']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-octopush']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportOctopushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-octopush'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportOctopush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-octopush']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-octopush']['post']>[1]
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
  const mutationDefaults = getPostApiTransportOctopushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportOctopushIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>,
) {
  return ['api', '/api/transport-octopush/{id}', toValue(params)] as const
}

export function getApiTransportOctopushIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportOctopushIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-octopush'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOctopushId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOctopushIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportOctopushIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-octopush'](toValue(params)).get({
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

export function getPutApiTransportOctopushIdMutationKey() {
  return ['api', '/api/transport-octopush/{id}', 'PUT'] as const
}

export function getPutApiTransportOctopushIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportOctopushIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-octopush'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportOctopushIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportOctopushIdMutationKey() {
  return ['api', '/api/transport-octopush/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportOctopushIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportOctopushIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-octopush'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-octopush']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportOctopushIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportOneSignalQueryKey(
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-one-signal', keyArgs] as const
}

export function getApiTransportOneSignalQueryOptions(
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0],
) {
  return {
    queryKey: getApiTransportOneSignalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-one-signal'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOneSignal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOneSignalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportOneSignalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-one-signal'].get({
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

export function getPostApiTransportOneSignalMutationKey() {
  return ['api', '/api/transport-one-signal', 'POST'] as const
}

export function getPostApiTransportOneSignalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-one-signal']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-one-signal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportOneSignalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-one-signal'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportOneSignal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-one-signal']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-one-signal']['post']>[1]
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
  const mutationDefaults = getPostApiTransportOneSignalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportOneSignalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>,
) {
  return ['api', '/api/transport-one-signal/{id}', toValue(params)] as const
}

export function getApiTransportOneSignalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportOneSignalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-one-signal'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOneSignalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOneSignalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportOneSignalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-one-signal'](toValue(params)).get({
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

export function getPutApiTransportOneSignalIdMutationKey() {
  return ['api', '/api/transport-one-signal/{id}', 'PUT'] as const
}

export function getPutApiTransportOneSignalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportOneSignalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-one-signal'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportOneSignalIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportOneSignalIdMutationKey() {
  return ['api', '/api/transport-one-signal/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportOneSignalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportOneSignalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-one-signal'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-one-signal']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-one-signal']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportOneSignalIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportOpsgenieQueryKey(
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-opsgenie', keyArgs] as const
}

export function getApiTransportOpsgenieQueryOptions(
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0],
) {
  return {
    queryKey: getApiTransportOpsgenieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-opsgenie'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOpsgenie<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOpsgenieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportOpsgenieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-opsgenie'].get({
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

export function getPostApiTransportOpsgenieMutationKey() {
  return ['api', '/api/transport-opsgenie', 'POST'] as const
}

export function getPostApiTransportOpsgenieMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-opsgenie']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-opsgenie']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportOpsgenieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-opsgenie'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportOpsgenie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-opsgenie']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-opsgenie']['post']>[1]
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
  const mutationDefaults = getPostApiTransportOpsgenieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportOpsgenieIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>,
) {
  return ['api', '/api/transport-opsgenie/{id}', toValue(params)] as const
}

export function getApiTransportOpsgenieIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportOpsgenieIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-opsgenie'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOpsgenieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOpsgenieIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportOpsgenieIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-opsgenie'](toValue(params)).get({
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

export function getPutApiTransportOpsgenieIdMutationKey() {
  return ['api', '/api/transport-opsgenie/{id}', 'PUT'] as const
}

export function getPutApiTransportOpsgenieIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportOpsgenieIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-opsgenie'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportOpsgenieIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportOpsgenieIdMutationKey() {
  return ['api', '/api/transport-opsgenie/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportOpsgenieIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportOpsgenieIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-opsgenie'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-opsgenie']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportOpsgenieIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportOrangeSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-orange-sms', keyArgs] as const
}

export function getApiTransportOrangeSmsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0],
) {
  return {
    queryKey: getApiTransportOrangeSmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-orange-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOrangeSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOrangeSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportOrangeSmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-orange-sms'].get({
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

export function getPostApiTransportOrangeSmsMutationKey() {
  return ['api', '/api/transport-orange-sms', 'POST'] as const
}

export function getPostApiTransportOrangeSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-orange-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-orange-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportOrangeSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-orange-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportOrangeSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-orange-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-orange-sms']['post']>[1]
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
  const mutationDefaults = getPostApiTransportOrangeSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportOrangeSmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>,
) {
  return ['api', '/api/transport-orange-sms/{id}', toValue(params)] as const
}

export function getApiTransportOrangeSmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportOrangeSmsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-orange-sms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOrangeSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOrangeSmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportOrangeSmsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-orange-sms'](toValue(params)).get({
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

export function getPutApiTransportOrangeSmsIdMutationKey() {
  return ['api', '/api/transport-orange-sms/{id}', 'PUT'] as const
}

export function getPutApiTransportOrangeSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportOrangeSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-orange-sms'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportOrangeSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportOrangeSmsIdMutationKey() {
  return ['api', '/api/transport-orange-sms/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportOrangeSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportOrangeSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-orange-sms'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-orange-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-orange-sms']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportOrangeSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportOvhCloudQueryKey(
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ovh-cloud', keyArgs] as const
}

export function getApiTransportOvhCloudQueryOptions(
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0],
) {
  return {
    queryKey: getApiTransportOvhCloudQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-ovh-cloud'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOvhCloud<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOvhCloudQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportOvhCloudQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-ovh-cloud'].get({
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

export function getPostApiTransportOvhCloudMutationKey() {
  return ['api', '/api/transport-ovh-cloud', 'POST'] as const
}

export function getPostApiTransportOvhCloudMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportOvhCloudMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ovh-cloud'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportOvhCloud<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-ovh-cloud']['post']>[1]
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
  const mutationDefaults = getPostApiTransportOvhCloudMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportOvhCloudIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>,
) {
  return ['api', '/api/transport-ovh-cloud/{id}', toValue(params)] as const
}

export function getApiTransportOvhCloudIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportOvhCloudIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-ovh-cloud'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportOvhCloudId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportOvhCloudIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportOvhCloudIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-ovh-cloud'](toValue(params)).get({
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

export function getPutApiTransportOvhCloudIdMutationKey() {
  return ['api', '/api/transport-ovh-cloud/{id}', 'PUT'] as const
}

export function getPutApiTransportOvhCloudIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportOvhCloudIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ovh-cloud'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportOvhCloudIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportOvhCloudIdMutationKey() {
  return ['api', '/api/transport-ovh-cloud/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportOvhCloudIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportOvhCloudIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ovh-cloud'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ovh-cloud']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportOvhCloudIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportPagerDutyQueryKey(
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-duty', keyArgs] as const
}

export function getApiTransportPagerDutyQueryOptions(
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0],
) {
  return {
    queryKey: getApiTransportPagerDutyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pager-duty'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPagerDuty<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPagerDutyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPagerDutyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pager-duty'].get({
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

export function getPostApiTransportPagerDutyMutationKey() {
  return ['api', '/api/transport-pager-duty', 'POST'] as const
}

export function getPostApiTransportPagerDutyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-pager-duty']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pager-duty']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPagerDutyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-duty'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPagerDuty<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-pager-duty']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pager-duty']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPagerDutyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPagerDutyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>,
) {
  return ['api', '/api/transport-pager-duty/{id}', toValue(params)] as const
}

export function getApiTransportPagerDutyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPagerDutyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pager-duty'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPagerDutyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPagerDutyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPagerDutyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pager-duty'](toValue(params)).get({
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

export function getPutApiTransportPagerDutyIdMutationKey() {
  return ['api', '/api/transport-pager-duty/{id}', 'PUT'] as const
}

export function getPutApiTransportPagerDutyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPagerDutyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-duty'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPagerDutyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportPagerDutyIdMutationKey() {
  return ['api', '/api/transport-pager-duty/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPagerDutyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPagerDutyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-duty'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-duty']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pager-duty']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportPagerDutyIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportPagerTreeQueryKey(
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-tree', keyArgs] as const
}

export function getApiTransportPagerTreeQueryOptions(
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0],
) {
  return {
    queryKey: getApiTransportPagerTreeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pager-tree'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPagerTree<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPagerTreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPagerTreeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pager-tree'].get({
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

export function getPostApiTransportPagerTreeMutationKey() {
  return ['api', '/api/transport-pager-tree', 'POST'] as const
}

export function getPostApiTransportPagerTreeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-pager-tree']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pager-tree']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPagerTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-tree'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPagerTree<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-pager-tree']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pager-tree']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPagerTreeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPagerTreeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>,
) {
  return ['api', '/api/transport-pager-tree/{id}', toValue(params)] as const
}

export function getApiTransportPagerTreeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPagerTreeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pager-tree'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPagerTreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPagerTreeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPagerTreeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pager-tree'](toValue(params)).get({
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

export function getPutApiTransportPagerTreeIdMutationKey() {
  return ['api', '/api/transport-pager-tree/{id}', 'PUT'] as const
}

export function getPutApiTransportPagerTreeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPagerTreeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-tree'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPagerTreeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportPagerTreeIdMutationKey() {
  return ['api', '/api/transport-pager-tree/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPagerTreeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPagerTreeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pager-tree'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pager-tree']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pager-tree']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportPagerTreeIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportPlivoQueryKey(
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-plivo', keyArgs] as const
}

export function getApiTransportPlivoQueryOptions(
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0],
) {
  return {
    queryKey: getApiTransportPlivoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-plivo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPlivo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPlivoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPlivoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-plivo'].get({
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

export function getPostApiTransportPlivoMutationKey() {
  return ['api', '/api/transport-plivo', 'POST'] as const
}

export function getPostApiTransportPlivoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-plivo']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-plivo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPlivoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-plivo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPlivo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-plivo']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-plivo']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPlivoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPlivoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>,
) {
  return ['api', '/api/transport-plivo/{id}', toValue(params)] as const
}

export function getApiTransportPlivoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPlivoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-plivo'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPlivoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPlivoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPlivoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-plivo'](toValue(params)).get({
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

export function getPutApiTransportPlivoIdMutationKey() {
  return ['api', '/api/transport-plivo/{id}', 'PUT'] as const
}

export function getPutApiTransportPlivoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPlivoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-plivo'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPlivoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportPlivoIdMutationKey() {
  return ['api', '/api/transport-plivo/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPlivoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPlivoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-plivo'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-plivo']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportPlivoIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportPushbulletQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushbullet', keyArgs] as const
}

export function getApiTransportPushbulletQueryOptions(
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0],
) {
  return {
    queryKey: getApiTransportPushbulletQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushbullet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushbullet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushbulletQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPushbulletQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushbullet'].get({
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

export function getPostApiTransportPushbulletMutationKey() {
  return ['api', '/api/transport-pushbullet', 'POST'] as const
}

export function getPostApiTransportPushbulletMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-pushbullet']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushbullet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPushbulletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushbullet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPushbullet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-pushbullet']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushbullet']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPushbulletMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPushbulletIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>,
) {
  return ['api', '/api/transport-pushbullet/{id}', toValue(params)] as const
}

export function getApiTransportPushbulletIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPushbulletIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushbullet'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushbulletId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushbulletIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPushbulletIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushbullet'](toValue(params)).get({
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

export function getPutApiTransportPushbulletIdMutationKey() {
  return ['api', '/api/transport-pushbullet/{id}', 'PUT'] as const
}

export function getPutApiTransportPushbulletIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPushbulletIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushbullet'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPushbulletIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportPushbulletIdMutationKey() {
  return ['api', '/api/transport-pushbullet/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPushbulletIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPushbulletIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushbullet'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushbullet']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-pushbullet']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportPushbulletIdMutationOptions<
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

export function getApiTransportPushoverQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushover', keyArgs] as const
}

export function getApiTransportPushoverQueryOptions(
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0],
) {
  return {
    queryKey: getApiTransportPushoverQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushover'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushover<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushoverQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPushoverQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushover'].get({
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

export function getPostApiTransportPushoverMutationKey() {
  return ['api', '/api/transport-pushover', 'POST'] as const
}

export function getPostApiTransportPushoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-pushover']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPushoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushover'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPushover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-pushover']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushover']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPushoverMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPushoverIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>,
) {
  return ['api', '/api/transport-pushover/{id}', toValue(params)] as const
}

export function getApiTransportPushoverIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPushoverIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushover'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushoverId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushoverIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPushoverIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushover'](toValue(params)).get({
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

export function getPutApiTransportPushoverIdMutationKey() {
  return ['api', '/api/transport-pushover/{id}', 'PUT'] as const
}

export function getPutApiTransportPushoverIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPushoverIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushover'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPushoverIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportPushoverIdMutationKey() {
  return ['api', '/api/transport-pushover/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPushoverIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPushoverIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushover'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushover']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportPushoverIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportPushyQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushy', keyArgs] as const
}

export function getApiTransportPushyQueryOptions(
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0],
) {
  return {
    queryKey: getApiTransportPushyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportPushyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushy'].get({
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

export function getPostApiTransportPushyMutationKey() {
  return ['api', '/api/transport-pushy', 'POST'] as const
}

export function getPostApiTransportPushyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-pushy']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-pushy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportPushyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportPushy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-pushy']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-pushy']['post']>[1]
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
  const mutationDefaults = getPostApiTransportPushyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportPushyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>,
) {
  return ['api', '/api/transport-pushy/{id}', toValue(params)] as const
}

export function getApiTransportPushyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportPushyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-pushy'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportPushyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportPushyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportPushyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-pushy'](toValue(params)).get({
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

export function getPutApiTransportPushyIdMutationKey() {
  return ['api', '/api/transport-pushy/{id}', 'PUT'] as const
}

export function getPutApiTransportPushyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportPushyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushy'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportPushyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportPushyIdMutationKey() {
  return ['api', '/api/transport-pushy/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportPushyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportPushyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-pushy'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-pushy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportPushyIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportRingCentralQueryKey(
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ring-central', keyArgs] as const
}

export function getApiTransportRingCentralQueryOptions(
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0],
) {
  return {
    queryKey: getApiTransportRingCentralQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-ring-central'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportRingCentral<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportRingCentralQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportRingCentralQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-ring-central'].get({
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

export function getPostApiTransportRingCentralMutationKey() {
  return ['api', '/api/transport-ring-central', 'POST'] as const
}

export function getPostApiTransportRingCentralMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-ring-central']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-ring-central']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportRingCentralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ring-central'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportRingCentral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-ring-central']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-ring-central']['post']>[1]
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
  const mutationDefaults = getPostApiTransportRingCentralMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportRingCentralIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>,
) {
  return ['api', '/api/transport-ring-central/{id}', toValue(params)] as const
}

export function getApiTransportRingCentralIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportRingCentralIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-ring-central'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportRingCentralId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportRingCentralIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportRingCentralIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-ring-central'](toValue(params)).get({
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

export function getPutApiTransportRingCentralIdMutationKey() {
  return ['api', '/api/transport-ring-central/{id}', 'PUT'] as const
}

export function getPutApiTransportRingCentralIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportRingCentralIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ring-central'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportRingCentralId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportRingCentralIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportRingCentralIdMutationKey() {
  return ['api', '/api/transport-ring-central/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportRingCentralIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportRingCentralIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-ring-central'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportRingCentralId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-ring-central']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-ring-central']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportRingCentralIdMutationOptions<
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

export function getApiTransportRocketChatQueryKey(
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-rocket-chat', keyArgs] as const
}

export function getApiTransportRocketChatQueryOptions(
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0],
) {
  return {
    queryKey: getApiTransportRocketChatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-rocket-chat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportRocketChat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportRocketChatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportRocketChatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-rocket-chat'].get({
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

export function getPostApiTransportRocketChatMutationKey() {
  return ['api', '/api/transport-rocket-chat', 'POST'] as const
}

export function getPostApiTransportRocketChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportRocketChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-rocket-chat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportRocketChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-rocket-chat']['post']>[1]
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
  const mutationDefaults = getPostApiTransportRocketChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportRocketChatIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>,
) {
  return ['api', '/api/transport-rocket-chat/{id}', toValue(params)] as const
}

export function getApiTransportRocketChatIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportRocketChatIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-rocket-chat'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportRocketChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportRocketChatIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportRocketChatIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-rocket-chat'](toValue(params)).get({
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

export function getPutApiTransportRocketChatIdMutationKey() {
  return ['api', '/api/transport-rocket-chat/{id}', 'PUT'] as const
}

export function getPutApiTransportRocketChatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportRocketChatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-rocket-chat'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportRocketChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportRocketChatIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportRocketChatIdMutationKey() {
  return ['api', '/api/transport-rocket-chat/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportRocketChatIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportRocketChatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-rocket-chat'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportRocketChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-rocket-chat']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportRocketChatIdMutationOptions<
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

export function getApiTransportSendberryQueryKey(
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendberry', keyArgs] as const
}

export function getApiTransportSendberryQueryOptions(
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0],
) {
  return {
    queryKey: getApiTransportSendberryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sendberry'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSendberry<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSendberryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSendberryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sendberry'].get({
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

export function getPostApiTransportSendberryMutationKey() {
  return ['api', '/api/transport-sendberry', 'POST'] as const
}

export function getPostApiTransportSendberryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sendberry']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sendberry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSendberryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendberry'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSendberry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sendberry']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sendberry']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSendberryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSendberryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>,
) {
  return ['api', '/api/transport-sendberry/{id}', toValue(params)] as const
}

export function getApiTransportSendberryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSendberryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sendberry'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSendberryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSendberryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSendberryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sendberry'](toValue(params)).get({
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

export function getPutApiTransportSendberryIdMutationKey() {
  return ['api', '/api/transport-sendberry/{id}', 'PUT'] as const
}

export function getPutApiTransportSendberryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSendberryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendberry'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSendberryIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSendberryIdMutationKey() {
  return ['api', '/api/transport-sendberry/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSendberryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSendberryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendberry'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendberry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sendberry']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportSendberryIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSendinblueQueryKey(
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendinblue', keyArgs] as const
}

export function getApiTransportSendinblueQueryOptions(
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0],
) {
  return {
    queryKey: getApiTransportSendinblueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sendinblue'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSendinblue<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSendinblueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSendinblueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sendinblue'].get({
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

export function getPostApiTransportSendinblueMutationKey() {
  return ['api', '/api/transport-sendinblue', 'POST'] as const
}

export function getPostApiTransportSendinblueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sendinblue']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sendinblue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSendinblueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendinblue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSendinblue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sendinblue']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sendinblue']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSendinblueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSendinblueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>,
) {
  return ['api', '/api/transport-sendinblue/{id}', toValue(params)] as const
}

export function getApiTransportSendinblueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSendinblueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sendinblue'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSendinblueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSendinblueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSendinblueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sendinblue'](toValue(params)).get({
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

export function getPutApiTransportSendinblueIdMutationKey() {
  return ['api', '/api/transport-sendinblue/{id}', 'PUT'] as const
}

export function getPutApiTransportSendinblueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSendinblueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendinblue'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSendinblueIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSendinblueIdMutationKey() {
  return ['api', '/api/transport-sendinblue/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSendinblueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSendinblueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sendinblue'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sendinblue']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sendinblue']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportSendinblueIdMutationOptions<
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

export function getApiTransportSimpleTextinQueryKey(
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-simple-textin', keyArgs] as const
}

export function getApiTransportSimpleTextinQueryOptions(
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0],
) {
  return {
    queryKey: getApiTransportSimpleTextinQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-simple-textin'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSimpleTextin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSimpleTextinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSimpleTextinQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-simple-textin'].get({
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

export function getPostApiTransportSimpleTextinMutationKey() {
  return ['api', '/api/transport-simple-textin', 'POST'] as const
}

export function getPostApiTransportSimpleTextinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-simple-textin']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-simple-textin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSimpleTextinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-simple-textin'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSimpleTextin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-simple-textin']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-simple-textin']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSimpleTextinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSimpleTextinIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>,
) {
  return ['api', '/api/transport-simple-textin/{id}', toValue(params)] as const
}

export function getApiTransportSimpleTextinIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSimpleTextinIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-simple-textin'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSimpleTextinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSimpleTextinIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSimpleTextinIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-simple-textin'](toValue(params)).get({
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

export function getPutApiTransportSimpleTextinIdMutationKey() {
  return ['api', '/api/transport-simple-textin/{id}', 'PUT'] as const
}

export function getPutApiTransportSimpleTextinIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSimpleTextinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-simple-textin'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['put']
            >[1]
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
  const mutationDefaults = getPutApiTransportSimpleTextinIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSimpleTextinIdMutationKey() {
  return ['api', '/api/transport-simple-textin/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSimpleTextinIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSimpleTextinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-simple-textin'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-simple-textin']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-simple-textin']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportSimpleTextinIdMutationOptions<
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

export function getApiTransportSinchQueryKey(
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sinch', keyArgs] as const
}

export function getApiTransportSinchQueryOptions(
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0],
) {
  return {
    queryKey: getApiTransportSinchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sinch'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSinch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSinchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSinchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sinch'].get({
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

export function getPostApiTransportSinchMutationKey() {
  return ['api', '/api/transport-sinch', 'POST'] as const
}

export function getPostApiTransportSinchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sinch']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sinch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSinchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sinch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSinch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sinch']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sinch']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSinchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSinchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>,
) {
  return ['api', '/api/transport-sinch/{id}', toValue(params)] as const
}

export function getApiTransportSinchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSinchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sinch'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSinchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSinchIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSinchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sinch'](toValue(params)).get({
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

export function getPutApiTransportSinchIdMutationKey() {
  return ['api', '/api/transport-sinch/{id}', 'PUT'] as const
}

export function getPutApiTransportSinchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSinchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sinch'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSinchIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportSinchIdMutationKey() {
  return ['api', '/api/transport-sinch/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSinchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSinchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sinch'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sinch']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSinchIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSlackQueryKey(
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-slack', keyArgs] as const
}

export function getApiTransportSlackQueryOptions(
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0],
) {
  return {
    queryKey: getApiTransportSlackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-slack'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSlack<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSlackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-slack']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSlackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-slack'].get({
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

export function getPostApiTransportSlackMutationKey() {
  return ['api', '/api/transport-slack', 'POST'] as const
}

export function getPostApiTransportSlackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-slack']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-slack']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSlackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-slack'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSlack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-slack']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-slack']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSlackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSlackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>,
) {
  return ['api', '/api/transport-slack/{id}', toValue(params)] as const
}

export function getApiTransportSlackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSlackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-slack'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSlackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSlackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSlackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-slack'](toValue(params)).get({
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

export function getPutApiTransportSlackIdMutationKey() {
  return ['api', '/api/transport-slack/{id}', 'PUT'] as const
}

export function getPutApiTransportSlackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSlackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-slack'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSlackIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportSlackIdMutationKey() {
  return ['api', '/api/transport-slack/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSlackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSlackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-slack'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-slack']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSlackIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSmsBiurasQueryKey(
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-biuras', keyArgs] as const
}

export function getApiTransportSmsBiurasQueryOptions(
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0],
) {
  return {
    queryKey: getApiTransportSmsBiurasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms-biuras'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsBiuras<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsBiurasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSmsBiurasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms-biuras'].get({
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

export function getPostApiTransportSmsBiurasMutationKey() {
  return ['api', '/api/transport-sms-biuras', 'POST'] as const
}

export function getPostApiTransportSmsBiurasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSmsBiurasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-biuras'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSmsBiuras<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms-biuras']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSmsBiurasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSmsBiurasIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>,
) {
  return ['api', '/api/transport-sms-biuras/{id}', toValue(params)] as const
}

export function getApiTransportSmsBiurasIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSmsBiurasIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms-biuras'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsBiurasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsBiurasIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSmsBiurasIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms-biuras'](toValue(params)).get({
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

export function getPutApiTransportSmsBiurasIdMutationKey() {
  return ['api', '/api/transport-sms-biuras/{id}', 'PUT'] as const
}

export function getPutApiTransportSmsBiurasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSmsBiurasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-biuras'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSmsBiurasIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSmsBiurasIdMutationKey() {
  return ['api', '/api/transport-sms-biuras/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSmsBiurasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSmsBiurasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-biuras'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-biuras']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportSmsBiurasIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSmsFactorQueryKey(
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-factor', keyArgs] as const
}

export function getApiTransportSmsFactorQueryOptions(
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0],
) {
  return {
    queryKey: getApiTransportSmsFactorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms-factor'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsFactor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsFactorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSmsFactorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms-factor'].get({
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

export function getPostApiTransportSmsFactorMutationKey() {
  return ['api', '/api/transport-sms-factor', 'POST'] as const
}

export function getPostApiTransportSmsFactorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sms-factor']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms-factor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSmsFactorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-factor'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSmsFactor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sms-factor']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms-factor']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSmsFactorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSmsFactorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>,
) {
  return ['api', '/api/transport-sms-factor/{id}', toValue(params)] as const
}

export function getApiTransportSmsFactorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSmsFactorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms-factor'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsFactorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsFactorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSmsFactorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms-factor'](toValue(params)).get({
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

export function getPutApiTransportSmsFactorIdMutationKey() {
  return ['api', '/api/transport-sms-factor/{id}', 'PUT'] as const
}

export function getPutApiTransportSmsFactorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSmsFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-factor'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSmsFactorIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSmsFactorIdMutationKey() {
  return ['api', '/api/transport-sms-factor/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSmsFactorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSmsFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms-factor'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms-factor']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-sms-factor']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportSmsFactorIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSms77QueryKey(
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms77', keyArgs] as const
}

export function getApiTransportSms77QueryOptions(
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0],
) {
  return {
    queryKey: getApiTransportSms77QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms77'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSms77<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSms77QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSms77QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms77'].get({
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

export function getPostApiTransportSms77MutationKey() {
  return ['api', '/api/transport-sms77', 'POST'] as const
}

export function getPostApiTransportSms77MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-sms77']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-sms77']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSms77MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms77'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSms77<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-sms77']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-sms77']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSms77MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSms77IdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>,
) {
  return ['api', '/api/transport-sms77/{id}', toValue(params)] as const
}

export function getApiTransportSms77IdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSms77IdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-sms77'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSms77Id<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSms77IdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSms77IdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-sms77'](toValue(params)).get({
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

export function getPutApiTransportSms77IdMutationKey() {
  return ['api', '/api/transport-sms77/{id}', 'PUT'] as const
}

export function getPutApiTransportSms77IdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSms77IdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms77'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSms77IdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportSms77IdMutationKey() {
  return ['api', '/api/transport-sms77/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSms77IdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSms77IdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-sms77'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-sms77']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSms77IdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSmsapiQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsapi', keyArgs] as const
}

export function getApiTransportSmsapiQueryOptions(
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0],
) {
  return {
    queryKey: getApiTransportSmsapiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsapi'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsapi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsapiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSmsapiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsapi'].get({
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

export function getPostApiTransportSmsapiMutationKey() {
  return ['api', '/api/transport-smsapi', 'POST'] as const
}

export function getPostApiTransportSmsapiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-smsapi']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsapi']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSmsapiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsapi'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSmsapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-smsapi']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsapi']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSmsapiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSmsapiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>,
) {
  return ['api', '/api/transport-smsapi/{id}', toValue(params)] as const
}

export function getApiTransportSmsapiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSmsapiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsapi'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsapiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsapiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSmsapiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsapi'](toValue(params)).get({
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

export function getPutApiTransportSmsapiIdMutationKey() {
  return ['api', '/api/transport-smsapi/{id}', 'PUT'] as const
}

export function getPutApiTransportSmsapiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSmsapiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsapi'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSmsapiIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSmsapiIdMutationKey() {
  return ['api', '/api/transport-smsapi/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSmsapiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSmsapiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsapi'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsapi']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSmsapiIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSmscQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsc', keyArgs] as const
}

export function getApiTransportSmscQueryOptions(
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0],
) {
  return {
    queryKey: getApiTransportSmscQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsc'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsc<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmscQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSmscQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsc'].get({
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

export function getPostApiTransportSmscMutationKey() {
  return ['api', '/api/transport-smsc', 'POST'] as const
}

export function getPostApiTransportSmscMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-smsc']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsc']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSmscMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsc'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSmsc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-smsc']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsc']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSmscMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSmscIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>,
) {
  return ['api', '/api/transport-smsc/{id}', toValue(params)] as const
}

export function getApiTransportSmscIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSmscIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsc'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmscId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmscIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSmscIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsc'](toValue(params)).get({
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

export function getPutApiTransportSmscIdMutationKey() {
  return ['api', '/api/transport-smsc/{id}', 'PUT'] as const
}

export function getPutApiTransportSmscIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSmscIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsc'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSmscIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportSmscIdMutationKey() {
  return ['api', '/api/transport-smsc/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSmscIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSmscIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsc'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsc']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSmscIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSmsmodeQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsmode', keyArgs] as const
}

export function getApiTransportSmsmodeQueryOptions(
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0],
) {
  return {
    queryKey: getApiTransportSmsmodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsmode'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsmode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsmodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSmsmodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsmode'].get({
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

export function getPostApiTransportSmsmodeMutationKey() {
  return ['api', '/api/transport-smsmode', 'POST'] as const
}

export function getPostApiTransportSmsmodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-smsmode']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-smsmode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSmsmodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsmode'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSmsmode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-smsmode']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-smsmode']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSmsmodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSmsmodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>,
) {
  return ['api', '/api/transport-smsmode/{id}', toValue(params)] as const
}

export function getApiTransportSmsmodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSmsmodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-smsmode'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSmsmodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSmsmodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSmsmodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-smsmode'](toValue(params)).get({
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

export function getPutApiTransportSmsmodeIdMutationKey() {
  return ['api', '/api/transport-smsmode/{id}', 'PUT'] as const
}

export function getPutApiTransportSmsmodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSmsmodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsmode'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSmsmodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSmsmodeIdMutationKey() {
  return ['api', '/api/transport-smsmode/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSmsmodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSmsmodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-smsmode'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-smsmode']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSmsmodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportSpotHitQueryKey(
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-spot-hit', keyArgs] as const
}

export function getApiTransportSpotHitQueryOptions(
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0],
) {
  return {
    queryKey: getApiTransportSpotHitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-spot-hit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSpotHit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSpotHitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportSpotHitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-spot-hit'].get({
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

export function getPostApiTransportSpotHitMutationKey() {
  return ['api', '/api/transport-spot-hit', 'POST'] as const
}

export function getPostApiTransportSpotHitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-spot-hit']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-spot-hit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportSpotHitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-spot-hit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportSpotHit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-spot-hit']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-spot-hit']['post']>[1]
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
  const mutationDefaults = getPostApiTransportSpotHitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportSpotHitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>,
) {
  return ['api', '/api/transport-spot-hit/{id}', toValue(params)] as const
}

export function getApiTransportSpotHitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportSpotHitIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-spot-hit'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportSpotHitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportSpotHitIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportSpotHitIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-spot-hit'](toValue(params)).get({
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

export function getPutApiTransportSpotHitIdMutationKey() {
  return ['api', '/api/transport-spot-hit/{id}', 'PUT'] as const
}

export function getPutApiTransportSpotHitIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportSpotHitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-spot-hit'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportSpotHitIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportSpotHitIdMutationKey() {
  return ['api', '/api/transport-spot-hit/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportSpotHitIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportSpotHitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-spot-hit'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-spot-hit']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportSpotHitIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTelegramQueryKey(
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telegram', keyArgs] as const
}

export function getApiTransportTelegramQueryOptions(
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0],
) {
  return {
    queryKey: getApiTransportTelegramQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-telegram'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTelegram<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTelegramQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTelegramQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-telegram'].get({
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

export function getPostApiTransportTelegramMutationKey() {
  return ['api', '/api/transport-telegram', 'POST'] as const
}

export function getPostApiTransportTelegramMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-telegram']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-telegram']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTelegramMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telegram'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTelegram<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-telegram']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-telegram']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTelegramMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTelegramIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>,
) {
  return ['api', '/api/transport-telegram/{id}', toValue(params)] as const
}

export function getApiTransportTelegramIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTelegramIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-telegram'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTelegramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTelegramIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTelegramIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-telegram'](toValue(params)).get({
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

export function getPutApiTransportTelegramIdMutationKey() {
  return ['api', '/api/transport-telegram/{id}', 'PUT'] as const
}

export function getPutApiTransportTelegramIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTelegramIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telegram'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTelegramIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTelegramIdMutationKey() {
  return ['api', '/api/transport-telegram/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTelegramIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTelegramIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telegram'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telegram']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTelegramIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTelnyxQueryKey(
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telnyx', keyArgs] as const
}

export function getApiTransportTelnyxQueryOptions(
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0],
) {
  return {
    queryKey: getApiTransportTelnyxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-telnyx'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTelnyx<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTelnyxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTelnyxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-telnyx'].get({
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

export function getPostApiTransportTelnyxMutationKey() {
  return ['api', '/api/transport-telnyx', 'POST'] as const
}

export function getPostApiTransportTelnyxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-telnyx']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-telnyx']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTelnyxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telnyx'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTelnyx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-telnyx']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-telnyx']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTelnyxMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTelnyxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>,
) {
  return ['api', '/api/transport-telnyx/{id}', toValue(params)] as const
}

export function getApiTransportTelnyxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTelnyxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-telnyx'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTelnyxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTelnyxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTelnyxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-telnyx'](toValue(params)).get({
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

export function getPutApiTransportTelnyxIdMutationKey() {
  return ['api', '/api/transport-telnyx/{id}', 'PUT'] as const
}

export function getPutApiTransportTelnyxIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTelnyxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telnyx'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTelnyxIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTelnyxIdMutationKey() {
  return ['api', '/api/transport-telnyx/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTelnyxIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTelnyxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-telnyx'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-telnyx']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTelnyxIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTermiiQueryKey(
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-termii', keyArgs] as const
}

export function getApiTransportTermiiQueryOptions(
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0],
) {
  return {
    queryKey: getApiTransportTermiiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-termii'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTermii<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTermiiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-termii']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTermiiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-termii'].get({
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

export function getPostApiTransportTermiiMutationKey() {
  return ['api', '/api/transport-termii', 'POST'] as const
}

export function getPostApiTransportTermiiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-termii']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-termii']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTermiiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-termii'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTermii<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-termii']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-termii']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTermiiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTermiiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>,
) {
  return ['api', '/api/transport-termii/{id}', toValue(params)] as const
}

export function getApiTransportTermiiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTermiiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-termii'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTermiiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTermiiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTermiiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-termii'](toValue(params)).get({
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

export function getPutApiTransportTermiiIdMutationKey() {
  return ['api', '/api/transport-termii/{id}', 'PUT'] as const
}

export function getPutApiTransportTermiiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTermiiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-termii'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTermiiIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTermiiIdMutationKey() {
  return ['api', '/api/transport-termii/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTermiiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTermiiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-termii'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-termii']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTermiiIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTrelloQueryKey(
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-trello', keyArgs] as const
}

export function getApiTransportTrelloQueryOptions(
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0],
) {
  return {
    queryKey: getApiTransportTrelloQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-trello'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTrello<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTrelloQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-trello']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTrelloQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-trello'].get({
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

export function getPostApiTransportTrelloMutationKey() {
  return ['api', '/api/transport-trello', 'POST'] as const
}

export function getPostApiTransportTrelloMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-trello']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-trello']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTrelloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-trello'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTrello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-trello']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-trello']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTrelloMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTrelloIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>,
) {
  return ['api', '/api/transport-trello/{id}', toValue(params)] as const
}

export function getApiTransportTrelloIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTrelloIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-trello'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTrelloId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTrelloIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTrelloIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-trello'](toValue(params)).get({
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

export function getPutApiTransportTrelloIdMutationKey() {
  return ['api', '/api/transport-trello/{id}', 'PUT'] as const
}

export function getPutApiTransportTrelloIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTrelloIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-trello'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTrelloIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTrelloIdMutationKey() {
  return ['api', '/api/transport-trello/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTrelloIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTrelloIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-trello'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-trello']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTrelloIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTurboSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-turbo-sms', keyArgs] as const
}

export function getApiTransportTurboSmsQueryOptions(
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0],
) {
  return {
    queryKey: getApiTransportTurboSmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-turbo-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTurboSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTurboSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTurboSmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-turbo-sms'].get({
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

export function getPostApiTransportTurboSmsMutationKey() {
  return ['api', '/api/transport-turbo-sms', 'POST'] as const
}

export function getPostApiTransportTurboSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTurboSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-turbo-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTurboSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-turbo-sms']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTurboSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTurboSmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>,
) {
  return ['api', '/api/transport-turbo-sms/{id}', toValue(params)] as const
}

export function getApiTransportTurboSmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTurboSmsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-turbo-sms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTurboSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTurboSmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTurboSmsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-turbo-sms'](toValue(params)).get({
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

export function getPutApiTransportTurboSmsIdMutationKey() {
  return ['api', '/api/transport-turbo-sms/{id}', 'PUT'] as const
}

export function getPutApiTransportTurboSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTurboSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-turbo-sms'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTurboSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTurboSmsIdMutationKey() {
  return ['api', '/api/transport-turbo-sms/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTurboSmsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTurboSmsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-turbo-sms'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-turbo-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiTransportTurboSmsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTwilioQueryKey(
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twilio', keyArgs] as const
}

export function getApiTransportTwilioQueryOptions(
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0],
) {
  return {
    queryKey: getApiTransportTwilioQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-twilio'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTwilio<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTwilioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTwilioQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-twilio'].get({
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

export function getPostApiTransportTwilioMutationKey() {
  return ['api', '/api/transport-twilio', 'POST'] as const
}

export function getPostApiTransportTwilioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-twilio']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-twilio']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTwilioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twilio'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTwilio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-twilio']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-twilio']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTwilioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTwilioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>,
) {
  return ['api', '/api/transport-twilio/{id}', toValue(params)] as const
}

export function getApiTransportTwilioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTwilioIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-twilio'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTwilioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTwilioIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTwilioIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-twilio'](toValue(params)).get({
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

export function getPutApiTransportTwilioIdMutationKey() {
  return ['api', '/api/transport-twilio/{id}', 'PUT'] as const
}

export function getPutApiTransportTwilioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTwilioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twilio'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTwilioIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTwilioIdMutationKey() {
  return ['api', '/api/transport-twilio/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTwilioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTwilioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twilio'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twilio']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTwilioIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportTwitterQueryKey(
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twitter', keyArgs] as const
}

export function getApiTransportTwitterQueryOptions(
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0],
) {
  return {
    queryKey: getApiTransportTwitterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-twitter'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTwitter<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTwitterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportTwitterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-twitter'].get({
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

export function getPostApiTransportTwitterMutationKey() {
  return ['api', '/api/transport-twitter', 'POST'] as const
}

export function getPostApiTransportTwitterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-twitter']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-twitter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportTwitterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twitter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportTwitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-twitter']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-twitter']['post']>[1]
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
  const mutationDefaults = getPostApiTransportTwitterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportTwitterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>,
) {
  return ['api', '/api/transport-twitter/{id}', toValue(params)] as const
}

export function getApiTransportTwitterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportTwitterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-twitter'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportTwitterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportTwitterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportTwitterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-twitter'](toValue(params)).get({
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

export function getPutApiTransportTwitterIdMutationKey() {
  return ['api', '/api/transport-twitter/{id}', 'PUT'] as const
}

export function getPutApiTransportTwitterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportTwitterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twitter'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportTwitterIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportTwitterIdMutationKey() {
  return ['api', '/api/transport-twitter/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportTwitterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportTwitterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-twitter'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-twitter']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportTwitterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportVonageQueryKey(
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-vonage', keyArgs] as const
}

export function getApiTransportVonageQueryOptions(
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0],
) {
  return {
    queryKey: getApiTransportVonageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-vonage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportVonage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportVonageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportVonageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-vonage'].get({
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

export function getPostApiTransportVonageMutationKey() {
  return ['api', '/api/transport-vonage', 'POST'] as const
}

export function getPostApiTransportVonageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-vonage']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-vonage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportVonageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-vonage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportVonage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-vonage']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-vonage']['post']>[1]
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
  const mutationDefaults = getPostApiTransportVonageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportVonageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>,
) {
  return ['api', '/api/transport-vonage/{id}', toValue(params)] as const
}

export function getApiTransportVonageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportVonageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-vonage'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportVonageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportVonageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportVonageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-vonage'](toValue(params)).get({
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

export function getPutApiTransportVonageIdMutationKey() {
  return ['api', '/api/transport-vonage/{id}', 'PUT'] as const
}

export function getPutApiTransportVonageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportVonageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-vonage'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportVonageIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportVonageIdMutationKey() {
  return ['api', '/api/transport-vonage/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportVonageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportVonageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-vonage'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-vonage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportVonageIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportWebhookQueryKey(
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-webhook', keyArgs] as const
}

export function getApiTransportWebhookQueryOptions(
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0],
) {
  return {
    queryKey: getApiTransportWebhookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-webhook'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportWebhook<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportWebhookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-webhook'].get({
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

export function getPostApiTransportWebhookMutationKey() {
  return ['api', '/api/transport-webhook', 'POST'] as const
}

export function getPostApiTransportWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-webhook']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-webhook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-webhook'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-webhook']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-webhook']['post']>[1]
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
  const mutationDefaults = getPostApiTransportWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>,
) {
  return ['api', '/api/transport-webhook/{id}', toValue(params)] as const
}

export function getApiTransportWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-webhook'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-webhook'](toValue(params)).get({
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

export function getPutApiTransportWebhookIdMutationKey() {
  return ['api', '/api/transport-webhook/{id}', 'PUT'] as const
}

export function getPutApiTransportWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-webhook'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportWebhookIdMutationKey() {
  return ['api', '/api/transport-webhook/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-webhook'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-webhook']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportYunpianQueryKey(
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-yunpian', keyArgs] as const
}

export function getApiTransportYunpianQueryOptions(
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0],
) {
  return {
    queryKey: getApiTransportYunpianQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-yunpian'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportYunpian<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportYunpianQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportYunpianQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-yunpian'].get({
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

export function getPostApiTransportYunpianMutationKey() {
  return ['api', '/api/transport-yunpian', 'POST'] as const
}

export function getPostApiTransportYunpianMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-yunpian']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-yunpian']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportYunpianMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-yunpian'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportYunpian<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-yunpian']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-yunpian']['post']>[1]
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
  const mutationDefaults = getPostApiTransportYunpianMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportYunpianIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>,
) {
  return ['api', '/api/transport-yunpian/{id}', toValue(params)] as const
}

export function getApiTransportYunpianIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportYunpianIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-yunpian'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportYunpianId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportYunpianIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportYunpianIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-yunpian'](toValue(params)).get({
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

export function getPutApiTransportYunpianIdMutationKey() {
  return ['api', '/api/transport-yunpian/{id}', 'PUT'] as const
}

export function getPutApiTransportYunpianIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportYunpianIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-yunpian'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportYunpianIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportYunpianIdMutationKey() {
  return ['api', '/api/transport-yunpian/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportYunpianIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportYunpianIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-yunpian'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-yunpian']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportYunpianIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportZendeskQueryKey(
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zendesk', keyArgs] as const
}

export function getApiTransportZendeskQueryOptions(
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0],
) {
  return {
    queryKey: getApiTransportZendeskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-zendesk'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportZendesk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportZendeskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportZendeskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-zendesk'].get({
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

export function getPostApiTransportZendeskMutationKey() {
  return ['api', '/api/transport-zendesk', 'POST'] as const
}

export function getPostApiTransportZendeskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-zendesk']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-zendesk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportZendeskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zendesk'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportZendesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-zendesk']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-zendesk']['post']>[1]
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
  const mutationDefaults = getPostApiTransportZendeskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportZendeskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>,
) {
  return ['api', '/api/transport-zendesk/{id}', toValue(params)] as const
}

export function getApiTransportZendeskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportZendeskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-zendesk'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportZendeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportZendeskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportZendeskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-zendesk'](toValue(params)).get({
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

export function getPutApiTransportZendeskIdMutationKey() {
  return ['api', '/api/transport-zendesk/{id}', 'PUT'] as const
}

export function getPutApiTransportZendeskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportZendeskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zendesk'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportZendeskIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTransportZendeskIdMutationKey() {
  return ['api', '/api/transport-zendesk/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportZendeskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportZendeskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zendesk'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zendesk']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportZendeskIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTransportZulipQueryKey(
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zulip', keyArgs] as const
}

export function getApiTransportZulipQueryOptions(
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0],
) {
  return {
    queryKey: getApiTransportZulipQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-zulip'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportZulip<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportZulipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransportZulipQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-zulip'].get({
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

export function getPostApiTransportZulipMutationKey() {
  return ['api', '/api/transport-zulip', 'POST'] as const
}

export function getPostApiTransportZulipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['transport-zulip']['post']>[0]
      options?: Parameters<(typeof client.api)['transport-zulip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTransportZulipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zulip'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTransportZulip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['transport-zulip']['post']>[0]
            options?: Parameters<(typeof client.api)['transport-zulip']['post']>[1]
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
  const mutationDefaults = getPostApiTransportZulipMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransportZulipIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>,
) {
  return ['api', '/api/transport-zulip/{id}', toValue(params)] as const
}

export function getApiTransportZulipIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransportZulipIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['transport-zulip'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransportZulipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransportZulipIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransportZulipIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['transport-zulip'](toValue(params)).get({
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

export function getPutApiTransportZulipIdMutationKey() {
  return ['api', '/api/transport-zulip/{id}', 'PUT'] as const
}

export function getPutApiTransportZulipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTransportZulipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zulip'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['put']>[1]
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
  const mutationDefaults = getPutApiTransportZulipIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiTransportZulipIdMutationKey() {
  return ['api', '/api/transport-zulip/{id}', 'DELETE'] as const
}

export function getDeleteApiTransportZulipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTransportZulipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['transport-zulip'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['transport-zulip']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiTransportZulipIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserAccountQueryKey(
  options?: Parameters<(typeof client.api)['user-account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account', keyArgs] as const
}

export function getApiUserAccountQueryOptions(
  options?: Parameters<(typeof client.api)['user-account']['get']>[0],
) {
  return {
    queryKey: getApiUserAccountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['user-account'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-account']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserAccountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['user-account'].get({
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

export function getApiUserAccountLevelCodeQueryKey(
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account-level-code', keyArgs] as const
}

export function getApiUserAccountLevelCodeQueryOptions(
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0],
) {
  return {
    queryKey: getApiUserAccountLevelCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['user-account-level-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserAccountLevelCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserAccountLevelCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserAccountLevelCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['user-account-level-code'].get({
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

export function getApiUserAccountLevelCodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account-level-code']>[0]>,
) {
  return ['api', '/api/user-account-level-code/{id}', toValue(params)] as const
}

export function getApiUserAccountLevelCodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account-level-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserAccountLevelCodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['user-account-level-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserAccountLevelCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account-level-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserAccountLevelCodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserAccountLevelCodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['user-account-level-code'](toValue(params)).get({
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

export function getApiUserAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account']>[0]>,
) {
  return ['api', '/api/user-account/{id}', toValue(params)] as const
}

export function getApiUserAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['user-account'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['user-account'](toValue(params)).get({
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

export function getPutApiUserAccountIdMutationKey() {
  return ['api', '/api/user-account/{id}', 'PUT'] as const
}

export function getPutApiUserAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['user-account'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['user-account']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['user-account']>['put']>[1]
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
  const mutationDefaults = getPutApiUserAccountIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
