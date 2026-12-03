import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getApiAlertLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['alert-log']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertLogQueryKey>
  >({
    queryKey: getApiAlertLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-log'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertLogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-log']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAlertLogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAlertLogStatusCodeQueryKey(
  options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-log-status-code', keyArgs] as const
}

export function getApiAlertLogStatusCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertLogStatusCodeQueryKey>
  >({
    queryKey: getApiAlertLogStatusCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-log-status-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertLogStatusCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-log-status-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertLogStatusCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-log-status-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAlertLogStatusCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAlertLogStatusCodeIdQueryKey(
  params: Parameters<(typeof client.api)['alert-log-status-code']>[0],
) {
  return ['api', '/api/alert-log-status-code/{id}', params] as const
}

export function getApiAlertLogStatusCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log-status-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertLogStatusCodeIdQueryKey>
  >({
    queryKey: getApiAlertLogStatusCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-log-status-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertLogStatusCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['alert-log-status-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertLogStatusCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-log-status-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAlertLogStatusCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAlertLogIdQueryKey(params: Parameters<(typeof client.api)['alert-log']>[0]) {
  return ['api', '/api/alert-log/{id}', params] as const
}

export function getApiAlertLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertLogIdQueryKey>
  >({
    queryKey: getApiAlertLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['alert-log']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertLogIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-log']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAlertLogIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiAlertServiceQueryKey(
  options?: Parameters<(typeof client.api)['alert-service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service', keyArgs] as const
}

export function getApiAlertServiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['alert-service']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertServiceQueryKey>
  >({
    queryKey: getApiAlertServiceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-service'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertService<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertServiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-service']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAlertServiceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiAlertService<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAlertServiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAlertServiceTransportCodeQueryKey(
  options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/alert-service-transport-code', keyArgs] as const
}

export function getApiAlertServiceTransportCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertServiceTransportCodeQueryKey>
  >({
    queryKey: getApiAlertServiceTransportCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-service-transport-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertServiceTransportCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['alert-service-transport-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertServiceTransportCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['alert-service-transport-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAlertServiceTransportCodeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAlertServiceTransportCodeIdQueryKey(
  params: Parameters<(typeof client.api)['alert-service-transport-code']>[0],
) {
  return ['api', '/api/alert-service-transport-code/{id}', params] as const
}

export function getApiAlertServiceTransportCodeIdQueryOptions<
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
  params: Parameters<(typeof client.api)['alert-service-transport-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertServiceTransportCodeIdQueryKey>
  >({
    queryKey: getApiAlertServiceTransportCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-service-transport-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertServiceTransportCodeId<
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
  params: () => Parameters<(typeof client.api)['alert-service-transport-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertServiceTransportCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-service-transport-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAlertServiceTransportCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAlertServiceIdQueryKey(
  params: Parameters<(typeof client.api)['alert-service']>[0],
) {
  return ['api', '/api/alert-service/{id}', params] as const
}

export function getApiAlertServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['alert-service']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlertServiceIdQueryKey>
  >({
    queryKey: getApiAlertServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['alert-service'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAlertServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['alert-service']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlertServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['alert-service']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAlertServiceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['alert-service']>[0]) {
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
      const { data, error } = await client.api['alert-service'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['alert-service']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAlertServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['alert-service']>[0]) {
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
      const { data, error } = await client.api['alert-service'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAlertServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['alert-service']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['alert-service']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAlertServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCreditsConsumptionQueryKey(
  options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/credits-consumption', keyArgs] as const
}

export function getApiCreditsConsumptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditsConsumptionQueryKey>
  >({
    queryKey: getApiCreditsConsumptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['credits-consumption'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCreditsConsumption<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['credits-consumption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCreditsConsumptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['credits-consumption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCreditsConsumptionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCreditsConsumptionIdQueryKey(
  params: Parameters<(typeof client.api)['credits-consumption']>[0],
) {
  return ['api', '/api/credits-consumption/{id}', params] as const
}

export function getApiCreditsConsumptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['credits-consumption']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCreditsConsumptionIdQueryKey>
  >({
    queryKey: getApiCreditsConsumptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['credits-consumption'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCreditsConsumptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['credits-consumption']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['credits-consumption']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCreditsConsumptionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['credits-consumption']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCreditsConsumptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiHttpMethodCodeQueryKey(
  options?: Parameters<(typeof client.api)['http-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/http-method-code', keyArgs] as const
}

export function getApiHttpMethodCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['http-method-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHttpMethodCodeQueryKey>
  >({
    queryKey: getApiHttpMethodCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['http-method-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHttpMethodCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['http-method-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHttpMethodCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['http-method-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHttpMethodCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHttpMethodCodeIdQueryKey(
  params: Parameters<(typeof client.api)['http-method-code']>[0],
) {
  return ['api', '/api/http-method-code/{id}', params] as const
}

export function getApiHttpMethodCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['http-method-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHttpMethodCodeIdQueryKey>
  >({
    queryKey: getApiHttpMethodCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['http-method-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHttpMethodCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['http-method-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['http-method-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHttpMethodCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['http-method-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHttpMethodCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMediaObjectQueryKey(
  options?: Parameters<(typeof client.api)['media-object']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/media-object', keyArgs] as const
}

export function getApiMediaObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['media-object']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMediaObjectQueryKey>
  >({
    queryKey: getApiMediaObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['media-object'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMediaObject<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['media-object']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMediaObjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['media-object']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMediaObjectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiMediaObject<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['media-object']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMediaObjectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiMediaObjectIdQueryKey(
  params: Parameters<(typeof client.api)['media-object']>[0],
) {
  return ['api', '/api/media-object/{id}', params] as const
}

export function getApiMediaObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['media-object']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMediaObjectIdQueryKey>
  >({
    queryKey: getApiMediaObjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['media-object'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMediaObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['media-object']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMediaObjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['media-object']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMediaObjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['media-object']>[0]) {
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
      const { data, error } = await client.api['media-object'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiMediaObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['media-object']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['media-object']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiMediaObjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiMonitorQueryKey(options?: Parameters<typeof client.api.monitor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor', keyArgs] as const
}

export function getApiMonitorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(options?: Parameters<typeof client.api.monitor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorQueryKey>
  >({
    queryKey: getApiMonitorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.monitor.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monitor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.monitor.post>[0]
            options?: Parameters<typeof client.api.monitor.post>[1]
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
    const mutationDefaults = getPostApiMonitorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiMonitorStatusCodeQueryKey(
  options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-code', keyArgs] as const
}

export function getApiMonitorStatusCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorStatusCodeQueryKey>
  >({
    queryKey: getApiMonitorStatusCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-status-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorStatusCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorStatusCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-status-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorStatusCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMonitorStatusCodeIdQueryKey(
  params: Parameters<(typeof client.api)['monitor-status-code']>[0],
) {
  return ['api', '/api/monitor-status-code/{id}', params] as const
}

export function getApiMonitorStatusCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorStatusCodeIdQueryKey>
  >({
    queryKey: getApiMonitorStatusCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-status-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorStatusCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['monitor-status-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorStatusCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMonitorStatusCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMonitorStatusLogQueryKey(
  options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-status-log', keyArgs] as const
}

export function getApiMonitorStatusLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorStatusLogQueryKey>
  >({
    queryKey: getApiMonitorStatusLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-status-log'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorStatusLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-status-log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorStatusLogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-status-log']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorStatusLogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMonitorStatusLogIdQueryKey(
  params: Parameters<(typeof client.api)['monitor-status-log']>[0],
) {
  return ['api', '/api/monitor-status-log/{id}', params] as const
}

export function getApiMonitorStatusLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-status-log']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorStatusLogIdQueryKey>
  >({
    queryKey: getApiMonitorStatusLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-status-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorStatusLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['monitor-status-log']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-status-log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorStatusLogIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-status-log']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMonitorStatusLogIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMonitorTypeCodeQueryKey(
  options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monitor-type-code', keyArgs] as const
}

export function getApiMonitorTypeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorTypeCodeQueryKey>
  >({
    queryKey: getApiMonitorTypeCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-type-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorTypeCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['monitor-type-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorTypeCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['monitor-type-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorTypeCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiMonitorTypeCodeIdQueryKey(
  params: Parameters<(typeof client.api)['monitor-type-code']>[0],
) {
  return ['api', '/api/monitor-type-code/{id}', params] as const
}

export function getApiMonitorTypeCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['monitor-type-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorTypeCodeIdQueryKey>
  >({
    queryKey: getApiMonitorTypeCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['monitor-type-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorTypeCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['monitor-type-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['monitor-type-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorTypeCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['monitor-type-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMonitorTypeCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMonitorIdQueryKey(params: Parameters<typeof client.api.monitor>[0]) {
  return ['api', '/api/monitor/{id}', params] as const
}

export function getApiMonitorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monitor>[0],
  options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonitorIdQueryKey>
  >({
    queryKey: getApiMonitorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .monitor(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiMonitorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.monitor>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monitor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonitorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monitor>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonitorIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.monitor>[0]) {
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
      const { data, error } = await client.api.monitor(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.monitor>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMonitorIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.monitor>[0]) {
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
      const { data, error } = await client.api.monitor(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiMonitorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monitor>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.monitor>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiMonitorIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPartitionQueryKey(options?: Parameters<typeof client.api.partition.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/partition', keyArgs] as const
}

export function getApiPartitionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.get>>['error'], null>,
>(options?: Parameters<typeof client.api.partition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartitionQueryKey>
  >({
    queryKey: getApiPartitionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.partition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPartition<
  TData = Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.partition.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartitionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.partition.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPartitionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiPartition<
  TError = Exclude<Awaited<ReturnType<typeof client.api.partition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.partition.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.partition.post>[0]
            options?: Parameters<typeof client.api.partition.post>[1]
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
    const mutationDefaults = getPostApiPartitionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPartitionIdQueryKey(params: Parameters<typeof client.api.partition>[0]) {
  return ['api', '/api/partition/{id}', params] as const
}

export function getApiPartitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.partition>[0],
  options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartitionIdQueryKey>
  >({
    queryKey: getApiPartitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .partition(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPartitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.partition>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.partition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartitionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.partition>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPartitionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.partition>[0]) {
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
      const { data, error } = await client.api.partition(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.partition>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPartitionIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.partition>[0]) {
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
      const { data, error } = await client.api.partition(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiPartitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.partition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.partition>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPartitionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPingQueryKey(options?: Parameters<typeof client.api.ping.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping', keyArgs] as const
}

export function getApiPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPingQueryKey>
  >({
    queryKey: getApiPingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPing<
  TData = Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.ping.post>[0]
            options?: Parameters<typeof client.api.ping.post>[1]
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
    const mutationDefaults = getPostApiPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPingMethodCodeQueryKey(
  options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ping-method-code', keyArgs] as const
}

export function getApiPingMethodCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPingMethodCodeQueryKey>
  >({
    queryKey: getApiPingMethodCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['ping-method-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPingMethodCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['ping-method-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPingMethodCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['ping-method-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPingMethodCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPingMethodCodeIdQueryKey(
  params: Parameters<(typeof client.api)['ping-method-code']>[0],
) {
  return ['api', '/api/ping-method-code/{id}', params] as const
}

export function getApiPingMethodCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ping-method-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPingMethodCodeIdQueryKey>
  >({
    queryKey: getApiPingMethodCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['ping-method-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPingMethodCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['ping-method-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ping-method-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPingMethodCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ping-method-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPingMethodCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiPingIdQueryKey(params: Parameters<typeof client.api.ping>[0]) {
  return ['api', '/api/ping/{id}', params] as const
}

export function getApiPingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.ping>[0],
  options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPingIdQueryKey>
  >({
    queryKey: getApiPingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ping(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiPingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.ping>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ping>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ping>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamInvitationQueryKey(
  options?: Parameters<(typeof client.api)['team-invitation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-invitation', keyArgs] as const
}

export function getApiTeamInvitationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['team-invitation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamInvitationQueryKey>
  >({
    queryKey: getApiTeamInvitationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-invitation'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamInvitation<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-invitation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamInvitationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-invitation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamInvitationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTeamInvitation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-invitation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTeamInvitationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTeamInvitationIdQueryKey(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
) {
  return ['api', '/api/team-invitation/{id}', params] as const
}

export function getApiTeamInvitationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-invitation']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamInvitationIdQueryKey>
  >({
    queryKey: getApiTeamInvitationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-invitation'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamInvitationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['team-invitation']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamInvitationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-invitation']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamInvitationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['team-invitation']>[0]) {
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
      const { data, error } = await client.api['team-invitation'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTeamInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-invitation']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['team-invitation']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTeamInvitationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTeamMemberQueryKey(
  options?: Parameters<(typeof client.api)['team-member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member', keyArgs] as const
}

export function getApiTeamMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['team-member']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['team-member']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamMemberQueryKey>
  >({
    queryKey: getApiTeamMemberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-member'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamMember<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['team-member']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamMemberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-member']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamMemberQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamMemberRoleCodeQueryKey(
  options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/team-member-role-code', keyArgs] as const
}

export function getApiTeamMemberRoleCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamMemberRoleCodeQueryKey>
  >({
    queryKey: getApiTeamMemberRoleCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-member-role-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamMemberRoleCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['team-member-role-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamMemberRoleCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['team-member-role-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamMemberRoleCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTeamMemberRoleCodeIdQueryKey(
  params: Parameters<(typeof client.api)['team-member-role-code']>[0],
) {
  return ['api', '/api/team-member-role-code/{id}', params] as const
}

export function getApiTeamMemberRoleCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member-role-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamMemberRoleCodeIdQueryKey>
  >({
    queryKey: getApiTeamMemberRoleCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-member-role-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamMemberRoleCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['team-member-role-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member-role-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamMemberRoleCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-member-role-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTeamMemberRoleCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiTeamMemberIdQueryKey(
  params: Parameters<(typeof client.api)['team-member']>[0],
) {
  return ['api', '/api/team-member/{id}', params] as const
}

export function getApiTeamMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['team-member']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTeamMemberIdQueryKey>
  >({
    queryKey: getApiTeamMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['team-member'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTeamMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['team-member']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTeamMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['team-member']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTeamMemberIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['team-member']>[0]) {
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
      const { data, error } = await client.api['team-member'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['team-member']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTeamMemberIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['team-member']>[0]) {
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
      const { data, error } = await client.api['team-member'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['team-member']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['team-member']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTeamMemberIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTimezoneCodeQueryKey(
  options?: Parameters<(typeof client.api)['timezone-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/timezone-code', keyArgs] as const
}

export function getApiTimezoneCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['timezone-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTimezoneCodeQueryKey>
  >({
    queryKey: getApiTimezoneCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['timezone-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTimezoneCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['timezone-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTimezoneCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['timezone-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTimezoneCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTimezoneCodeIdQueryKey(
  params: Parameters<(typeof client.api)['timezone-code']>[0],
) {
  return ['api', '/api/timezone-code/{id}', params] as const
}

export function getApiTimezoneCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['timezone-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTimezoneCodeIdQueryKey>
  >({
    queryKey: getApiTimezoneCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['timezone-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTimezoneCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['timezone-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['timezone-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTimezoneCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['timezone-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTimezoneCodeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTransportAlertaQueryKey(
  options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-alerta', keyArgs] as const
}

export function getApiTransportAlertaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAlertaQueryKey>
  >({
    queryKey: getApiTransportAlertaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-alerta'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAlerta<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-alerta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAlertaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-alerta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportAlertaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportAlerta<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-alerta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportAlertaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportAlertaIdQueryKey(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
) {
  return ['api', '/api/transport-alerta/{id}', params] as const
}

export function getApiTransportAlertaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAlertaIdQueryKey>
  >({
    queryKey: getApiTransportAlertaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-alerta'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAlertaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAlertaIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-alerta']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportAlertaIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-alerta']>[0]) {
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
      const { data, error } = await client.api['transport-alerta'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportAlertaIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-alerta']>[0]) {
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
      const { data, error } = await client.api['transport-alerta'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportAlertaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-alerta']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-alerta']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportAlertaIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportAllMySmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-all-my-sms', keyArgs] as const
}

export function getApiTransportAllMySmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAllMySmsQueryKey>
  >({
    queryKey: getApiTransportAllMySmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-all-my-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAllMySms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAllMySmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-all-my-sms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportAllMySmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportAllMySms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-all-my-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportAllMySmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportAllMySmsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
) {
  return ['api', '/api/transport-all-my-sms/{id}', params] as const
}

export function getApiTransportAllMySmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAllMySmsIdQueryKey>
  >({
    queryKey: getApiTransportAllMySmsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-all-my-sms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAllMySmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAllMySmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-all-my-sms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportAllMySmsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-all-my-sms']>[0]) {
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
      const { data, error } = await client.api['transport-all-my-sms'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportAllMySmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-all-my-sms']>[0]) {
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
      const { data, error } = await client.api['transport-all-my-sms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportAllMySmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-all-my-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-all-my-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportAllMySmsIdMutationOptions<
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

export function getApiTransportAmazonSnsQueryKey(
  options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-amazon-sns', keyArgs] as const
}

export function getApiTransportAmazonSnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAmazonSnsQueryKey>
  >({
    queryKey: getApiTransportAmazonSnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-amazon-sns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAmazonSns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAmazonSnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-amazon-sns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportAmazonSnsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportAmazonSns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-amazon-sns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportAmazonSnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportAmazonSnsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
) {
  return ['api', '/api/transport-amazon-sns/{id}', params] as const
}

export function getApiTransportAmazonSnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportAmazonSnsIdQueryKey>
  >({
    queryKey: getApiTransportAmazonSnsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-amazon-sns'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportAmazonSnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportAmazonSnsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-amazon-sns']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportAmazonSnsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-amazon-sns']>[0]) {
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
      const { data, error } = await client.api['transport-amazon-sns'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportAmazonSnsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-amazon-sns']>[0]) {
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
      const { data, error } = await client.api['transport-amazon-sns'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportAmazonSnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-amazon-sns']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-amazon-sns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportAmazonSnsIdMutationOptions<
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

export function getApiTransportBandwidthQueryKey(
  options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-bandwidth', keyArgs] as const
}

export function getApiTransportBandwidthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportBandwidthQueryKey>
  >({
    queryKey: getApiTransportBandwidthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-bandwidth'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportBandwidth<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportBandwidthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-bandwidth']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportBandwidthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportBandwidth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-bandwidth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportBandwidthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportBandwidthIdQueryKey(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
) {
  return ['api', '/api/transport-bandwidth/{id}', params] as const
}

export function getApiTransportBandwidthIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportBandwidthIdQueryKey>
  >({
    queryKey: getApiTransportBandwidthIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-bandwidth'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportBandwidthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportBandwidthIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-bandwidth']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportBandwidthIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-bandwidth']>[0]) {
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
      const { data, error } = await client.api['transport-bandwidth'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportBandwidthIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-bandwidth']>[0]) {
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
      const { data, error } = await client.api['transport-bandwidth'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportBandwidthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-bandwidth']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-bandwidth']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportBandwidthIdMutationOptions<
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

export function getApiTransportChatworkQueryKey(
  options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-chatwork', keyArgs] as const
}

export function getApiTransportChatworkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportChatworkQueryKey>
  >({
    queryKey: getApiTransportChatworkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-chatwork'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportChatwork<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-chatwork']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportChatworkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-chatwork']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportChatworkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportChatwork<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-chatwork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportChatworkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportChatworkIdQueryKey(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
) {
  return ['api', '/api/transport-chatwork/{id}', params] as const
}

export function getApiTransportChatworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportChatworkIdQueryKey>
  >({
    queryKey: getApiTransportChatworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-chatwork'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportChatworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportChatworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-chatwork']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportChatworkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-chatwork']>[0]) {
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
      const { data, error } = await client.api['transport-chatwork'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportChatworkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-chatwork']>[0]) {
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
      const { data, error } = await client.api['transport-chatwork'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportChatworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-chatwork']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-chatwork']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportChatworkIdMutationOptions<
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

export function getApiTransportClickSendQueryKey(
  options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-click-send', keyArgs] as const
}

export function getApiTransportClickSendQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportClickSendQueryKey>
  >({
    queryKey: getApiTransportClickSendQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-click-send'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportClickSend<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-click-send']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportClickSendQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-click-send']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportClickSendQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportClickSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-click-send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportClickSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportClickSendIdQueryKey(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
) {
  return ['api', '/api/transport-click-send/{id}', params] as const
}

export function getApiTransportClickSendIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportClickSendIdQueryKey>
  >({
    queryKey: getApiTransportClickSendIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-click-send'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportClickSendId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportClickSendIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-click-send']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportClickSendIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-click-send']>[0]) {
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
      const { data, error } = await client.api['transport-click-send'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportClickSendIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-click-send']>[0]) {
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
      const { data, error } = await client.api['transport-click-send'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportClickSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-click-send']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-click-send']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportClickSendIdMutationOptions<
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

export function getApiTransportClickatellQueryKey(
  options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-clickatell', keyArgs] as const
}

export function getApiTransportClickatellQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportClickatellQueryKey>
  >({
    queryKey: getApiTransportClickatellQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-clickatell'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportClickatell<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-clickatell']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportClickatellQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-clickatell']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportClickatellQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportClickatell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-clickatell']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportClickatellMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportClickatellIdQueryKey(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
) {
  return ['api', '/api/transport-clickatell/{id}', params] as const
}

export function getApiTransportClickatellIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportClickatellIdQueryKey>
  >({
    queryKey: getApiTransportClickatellIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-clickatell'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportClickatellId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportClickatellIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-clickatell']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportClickatellIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-clickatell']>[0]) {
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
      const { data, error } = await client.api['transport-clickatell'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportClickatellIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-clickatell']>[0]) {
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
      const { data, error } = await client.api['transport-clickatell'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportClickatellId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-clickatell']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-clickatell']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportClickatellIdMutationOptions<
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

export function getApiTransportContactEveryoneQueryKey(
  options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-contact-everyone', keyArgs] as const
}

export function getApiTransportContactEveryoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportContactEveryoneQueryKey>
  >({
    queryKey: getApiTransportContactEveryoneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-contact-everyone'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportContactEveryone<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportContactEveryoneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-contact-everyone']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportContactEveryoneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportContactEveryone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-contact-everyone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportContactEveryoneMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportContactEveryoneIdQueryKey(
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
) {
  return ['api', '/api/transport-contact-everyone/{id}', params] as const
}

export function getApiTransportContactEveryoneIdQueryOptions<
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
  params: Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportContactEveryoneIdQueryKey>
  >({
    queryKey: getApiTransportContactEveryoneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-contact-everyone'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportContactEveryoneId<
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
  params: () => Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportContactEveryoneIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-contact-everyone']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportContactEveryoneIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-contact-everyone']>[0]) {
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
      const { data, error } = await client.api['transport-contact-everyone'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportContactEveryoneIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-contact-everyone']>[0]) {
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
      const { data, error } = await client.api['transport-contact-everyone'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportContactEveryoneId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-contact-everyone']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-contact-everyone']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportContactEveryoneIdMutationOptions<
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

export function getApiTransportDiscordQueryKey(
  options?: Parameters<(typeof client.api)['transport-discord']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-discord', keyArgs] as const
}

export function getApiTransportDiscordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-discord']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportDiscordQueryKey>
  >({
    queryKey: getApiTransportDiscordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-discord'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportDiscord<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-discord']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportDiscordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-discord']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportDiscordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportDiscord<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-discord']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportDiscordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportDiscordIdQueryKey(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
) {
  return ['api', '/api/transport-discord/{id}', params] as const
}

export function getApiTransportDiscordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-discord']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportDiscordIdQueryKey>
  >({
    queryKey: getApiTransportDiscordIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-discord'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportDiscordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-discord']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportDiscordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-discord']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportDiscordIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-discord']>[0]) {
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
      const { data, error } = await client.api['transport-discord'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-discord']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportDiscordIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-discord']>[0]) {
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
      const { data, error } = await client.api['transport-discord'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportDiscordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-discord']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-discord']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportDiscordIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportEmailQueryKey(
  options?: Parameters<(typeof client.api)['transport-email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-email', keyArgs] as const
}

export function getApiTransportEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-email']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEmailQueryKey>
  >({
    queryKey: getApiTransportEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-email'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-email']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-email']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportEmailIdQueryKey(
  params: Parameters<(typeof client.api)['transport-email']>[0],
) {
  return ['api', '/api/transport-email/{id}', params] as const
}

export function getApiTransportEmailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-email']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEmailIdQueryKey>
  >({
    queryKey: getApiTransportEmailIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-email'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-email']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEmailIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-email']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportEmailIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-email']>[0]) {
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
      const { data, error } = await client.api['transport-email'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-email']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportEmailIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-email']>[0]) {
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
      const { data, error } = await client.api['transport-email'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportEmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-email']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-email']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportEmailIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportEngagespotQueryKey(
  options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-engagespot', keyArgs] as const
}

export function getApiTransportEngagespotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEngagespotQueryKey>
  >({
    queryKey: getApiTransportEngagespotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-engagespot'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEngagespot<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-engagespot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEngagespotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-engagespot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportEngagespotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportEngagespot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-engagespot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportEngagespotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportEngagespotIdQueryKey(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
) {
  return ['api', '/api/transport-engagespot/{id}', params] as const
}

export function getApiTransportEngagespotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEngagespotIdQueryKey>
  >({
    queryKey: getApiTransportEngagespotIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-engagespot'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEngagespotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEngagespotIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-engagespot']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportEngagespotIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-engagespot']>[0]) {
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
      const { data, error } = await client.api['transport-engagespot'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportEngagespotIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-engagespot']>[0]) {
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
      const { data, error } = await client.api['transport-engagespot'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportEngagespotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-engagespot']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-engagespot']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportEngagespotIdMutationOptions<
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

export function getApiTransportEsendexQueryKey(
  options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-esendex', keyArgs] as const
}

export function getApiTransportEsendexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEsendexQueryKey>
  >({
    queryKey: getApiTransportEsendexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-esendex'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEsendex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-esendex']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEsendexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-esendex']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportEsendexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportEsendex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-esendex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportEsendexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportEsendexIdQueryKey(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
) {
  return ['api', '/api/transport-esendex/{id}', params] as const
}

export function getApiTransportEsendexIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportEsendexIdQueryKey>
  >({
    queryKey: getApiTransportEsendexIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-esendex'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportEsendexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportEsendexIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-esendex']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportEsendexIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-esendex']>[0]) {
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
      const { data, error } = await client.api['transport-esendex'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportEsendexIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-esendex']>[0]) {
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
      const { data, error } = await client.api['transport-esendex'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportEsendexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-esendex']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-esendex']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportEsendexIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportExpoQueryKey(
  options?: Parameters<(typeof client.api)['transport-expo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-expo', keyArgs] as const
}

export function getApiTransportExpoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-expo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportExpoQueryKey>
  >({
    queryKey: getApiTransportExpoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-expo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportExpo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-expo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportExpoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-expo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportExpoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportExpo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-expo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportExpoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportExpoIdQueryKey(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
) {
  return ['api', '/api/transport-expo/{id}', params] as const
}

export function getApiTransportExpoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-expo']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportExpoIdQueryKey>
  >({
    queryKey: getApiTransportExpoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-expo'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportExpoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-expo']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportExpoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-expo']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportExpoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-expo']>[0]) {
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
      const { data, error } = await client.api['transport-expo'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-expo']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportExpoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-expo']>[0]) {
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
      const { data, error } = await client.api['transport-expo'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportExpoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-expo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-expo']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportExpoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportFirebaseQueryKey(
  options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-firebase', keyArgs] as const
}

export function getApiTransportFirebaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFirebaseQueryKey>
  >({
    queryKey: getApiTransportFirebaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-firebase'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFirebase<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-firebase']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFirebaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-firebase']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportFirebaseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportFirebase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-firebase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportFirebaseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportFirebaseIdQueryKey(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
) {
  return ['api', '/api/transport-firebase/{id}', params] as const
}

export function getApiTransportFirebaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFirebaseIdQueryKey>
  >({
    queryKey: getApiTransportFirebaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-firebase'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFirebaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFirebaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-firebase']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportFirebaseIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-firebase']>[0]) {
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
      const { data, error } = await client.api['transport-firebase'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportFirebaseIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-firebase']>[0]) {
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
      const { data, error } = await client.api['transport-firebase'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportFirebaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-firebase']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-firebase']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportFirebaseIdMutationOptions<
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

export function getApiTransportFortySixElksQueryKey(
  options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-forty-six-elks', keyArgs] as const
}

export function getApiTransportFortySixElksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFortySixElksQueryKey>
  >({
    queryKey: getApiTransportFortySixElksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-forty-six-elks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFortySixElks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFortySixElksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-forty-six-elks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportFortySixElksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportFortySixElks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-forty-six-elks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportFortySixElksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportFortySixElksIdQueryKey(
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
) {
  return ['api', '/api/transport-forty-six-elks/{id}', params] as const
}

export function getApiTransportFortySixElksIdQueryOptions<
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
  params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFortySixElksIdQueryKey>
  >({
    queryKey: getApiTransportFortySixElksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-forty-six-elks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFortySixElksId<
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
  params: () => Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFortySixElksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-forty-six-elks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportFortySixElksIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0]) {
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
      const { data, error } = await client.api['transport-forty-six-elks'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportFortySixElksIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-forty-six-elks']>[0]) {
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
      const { data, error } = await client.api['transport-forty-six-elks'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportFortySixElksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-forty-six-elks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-forty-six-elks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportFortySixElksIdMutationOptions<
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

export function getApiTransportFreeMobileQueryKey(
  options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-free-mobile', keyArgs] as const
}

export function getApiTransportFreeMobileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFreeMobileQueryKey>
  >({
    queryKey: getApiTransportFreeMobileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-free-mobile'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFreeMobile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFreeMobileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-free-mobile']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportFreeMobileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportFreeMobile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-free-mobile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportFreeMobileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportFreeMobileIdQueryKey(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
) {
  return ['api', '/api/transport-free-mobile/{id}', params] as const
}

export function getApiTransportFreeMobileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFreeMobileIdQueryKey>
  >({
    queryKey: getApiTransportFreeMobileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-free-mobile'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFreeMobileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFreeMobileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-free-mobile']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportFreeMobileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-free-mobile']>[0]) {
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
      const { data, error } = await client.api['transport-free-mobile'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportFreeMobileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-free-mobile']>[0]) {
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
      const { data, error } = await client.api['transport-free-mobile'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportFreeMobileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-free-mobile']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-free-mobile']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportFreeMobileIdMutationOptions<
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

export function getApiTransportFreshdeskQueryKey(
  options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-freshdesk', keyArgs] as const
}

export function getApiTransportFreshdeskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFreshdeskQueryKey>
  >({
    queryKey: getApiTransportFreshdeskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-freshdesk'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFreshdesk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFreshdeskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-freshdesk']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportFreshdeskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportFreshdesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-freshdesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportFreshdeskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportFreshdeskIdQueryKey(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
) {
  return ['api', '/api/transport-freshdesk/{id}', params] as const
}

export function getApiTransportFreshdeskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportFreshdeskIdQueryKey>
  >({
    queryKey: getApiTransportFreshdeskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-freshdesk'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportFreshdeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportFreshdeskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-freshdesk']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportFreshdeskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-freshdesk']>[0]) {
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
      const { data, error } = await client.api['transport-freshdesk'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportFreshdeskIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-freshdesk']>[0]) {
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
      const { data, error } = await client.api['transport-freshdesk'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportFreshdeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-freshdesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-freshdesk']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportFreshdeskIdMutationOptions<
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

export function getApiTransportGatewayApiQueryKey(
  options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gateway-api', keyArgs] as const
}

export function getApiTransportGatewayApiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGatewayApiQueryKey>
  >({
    queryKey: getApiTransportGatewayApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gateway-api'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGatewayApi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGatewayApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gateway-api']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportGatewayApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportGatewayApi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gateway-api']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportGatewayApiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportGatewayApiIdQueryKey(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
) {
  return ['api', '/api/transport-gateway-api/{id}', params] as const
}

export function getApiTransportGatewayApiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGatewayApiIdQueryKey>
  >({
    queryKey: getApiTransportGatewayApiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gateway-api'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGatewayApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGatewayApiIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gateway-api']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportGatewayApiIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gateway-api']>[0]) {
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
      const { data, error } = await client.api['transport-gateway-api'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportGatewayApiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gateway-api']>[0]) {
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
      const { data, error } = await client.api['transport-gateway-api'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportGatewayApiId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-gateway-api']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gateway-api']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportGatewayApiIdMutationOptions<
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

export function getApiTransportGitterQueryKey(
  options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gitter', keyArgs] as const
}

export function getApiTransportGitterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGitterQueryKey>
  >({
    queryKey: getApiTransportGitterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gitter'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGitter<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gitter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGitterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gitter']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportGitterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportGitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportGitterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportGitterIdQueryKey(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
) {
  return ['api', '/api/transport-gitter/{id}', params] as const
}

export function getApiTransportGitterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGitterIdQueryKey>
  >({
    queryKey: getApiTransportGitterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gitter'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGitterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGitterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gitter']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportGitterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gitter']>[0]) {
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
      const { data, error } = await client.api['transport-gitter'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportGitterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gitter']>[0]) {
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
      const { data, error } = await client.api['transport-gitter'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportGitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gitter']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportGitterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportGoogleChatQueryKey(
  options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-google-chat', keyArgs] as const
}

export function getApiTransportGoogleChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGoogleChatQueryKey>
  >({
    queryKey: getApiTransportGoogleChatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-google-chat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGoogleChat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-google-chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGoogleChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-google-chat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportGoogleChatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportGoogleChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-google-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportGoogleChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportGoogleChatIdQueryKey(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
) {
  return ['api', '/api/transport-google-chat/{id}', params] as const
}

export function getApiTransportGoogleChatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGoogleChatIdQueryKey>
  >({
    queryKey: getApiTransportGoogleChatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-google-chat'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGoogleChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGoogleChatIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-google-chat']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportGoogleChatIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-google-chat']>[0]) {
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
      const { data, error } = await client.api['transport-google-chat'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportGoogleChatIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-google-chat']>[0]) {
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
      const { data, error } = await client.api['transport-google-chat'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportGoogleChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-google-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-google-chat']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportGoogleChatIdMutationOptions<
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

export function getApiTransportGotifyQueryKey(
  options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-gotify', keyArgs] as const
}

export function getApiTransportGotifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGotifyQueryKey>
  >({
    queryKey: getApiTransportGotifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gotify'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGotify<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-gotify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGotifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-gotify']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportGotifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportGotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-gotify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportGotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportGotifyIdQueryKey(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
) {
  return ['api', '/api/transport-gotify/{id}', params] as const
}

export function getApiTransportGotifyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportGotifyIdQueryKey>
  >({
    queryKey: getApiTransportGotifyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-gotify'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportGotifyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportGotifyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-gotify']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportGotifyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gotify']>[0]) {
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
      const { data, error } = await client.api['transport-gotify'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportGotifyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-gotify']>[0]) {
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
      const { data, error } = await client.api['transport-gotify'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportGotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-gotify']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-gotify']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportGotifyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportHelpScoutQueryKey(
  options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-help-scout', keyArgs] as const
}

export function getApiTransportHelpScoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportHelpScoutQueryKey>
  >({
    queryKey: getApiTransportHelpScoutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-help-scout'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportHelpScout<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-help-scout']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportHelpScoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-help-scout']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportHelpScoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportHelpScout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-help-scout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportHelpScoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportHelpScoutIdQueryKey(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
) {
  return ['api', '/api/transport-help-scout/{id}', params] as const
}

export function getApiTransportHelpScoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportHelpScoutIdQueryKey>
  >({
    queryKey: getApiTransportHelpScoutIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-help-scout'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportHelpScoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportHelpScoutIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-help-scout']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportHelpScoutIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-help-scout']>[0]) {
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
      const { data, error } = await client.api['transport-help-scout'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportHelpScoutIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-help-scout']>[0]) {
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
      const { data, error } = await client.api['transport-help-scout'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportHelpScoutId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-help-scout']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-help-scout']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportHelpScoutIdMutationOptions<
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

export function getApiTransportInfobipQueryKey(
  options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-infobip', keyArgs] as const
}

export function getApiTransportInfobipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportInfobipQueryKey>
  >({
    queryKey: getApiTransportInfobipQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-infobip'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportInfobip<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-infobip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportInfobipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-infobip']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportInfobipQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportInfobip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-infobip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportInfobipMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportInfobipIdQueryKey(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
) {
  return ['api', '/api/transport-infobip/{id}', params] as const
}

export function getApiTransportInfobipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportInfobipIdQueryKey>
  >({
    queryKey: getApiTransportInfobipIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-infobip'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportInfobipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportInfobipIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-infobip']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportInfobipIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-infobip']>[0]) {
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
      const { data, error } = await client.api['transport-infobip'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportInfobipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-infobip']>[0]) {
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
      const { data, error } = await client.api['transport-infobip'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportInfobipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-infobip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-infobip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportInfobipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportIqsmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-iqsms', keyArgs] as const
}

export function getApiTransportIqsmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportIqsmsQueryKey>
  >({
    queryKey: getApiTransportIqsmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-iqsms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportIqsms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-iqsms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportIqsmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-iqsms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportIqsmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportIqsms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-iqsms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportIqsmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportIqsmsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
) {
  return ['api', '/api/transport-iqsms/{id}', params] as const
}

export function getApiTransportIqsmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportIqsmsIdQueryKey>
  >({
    queryKey: getApiTransportIqsmsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-iqsms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportIqsmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportIqsmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-iqsms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportIqsmsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-iqsms']>[0]) {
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
      const { data, error } = await client.api['transport-iqsms'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportIqsmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-iqsms']>[0]) {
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
      const { data, error } = await client.api['transport-iqsms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportIqsmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-iqsms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-iqsms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportIqsmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportKazInfoTehQueryKey(
  options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-kaz-info-teh', keyArgs] as const
}

export function getApiTransportKazInfoTehQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportKazInfoTehQueryKey>
  >({
    queryKey: getApiTransportKazInfoTehQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-kaz-info-teh'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportKazInfoTeh<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportKazInfoTehQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-kaz-info-teh']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportKazInfoTehQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportKazInfoTeh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-kaz-info-teh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportKazInfoTehMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportKazInfoTehIdQueryKey(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
) {
  return ['api', '/api/transport-kaz-info-teh/{id}', params] as const
}

export function getApiTransportKazInfoTehIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportKazInfoTehIdQueryKey>
  >({
    queryKey: getApiTransportKazInfoTehIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-kaz-info-teh'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportKazInfoTehId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportKazInfoTehIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportKazInfoTehIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]) {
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
      const { data, error } = await client.api['transport-kaz-info-teh'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportKazInfoTehIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-kaz-info-teh']>[0]) {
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
      const { data, error } = await client.api['transport-kaz-info-teh'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportKazInfoTehId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-kaz-info-teh']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-kaz-info-teh']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportKazInfoTehIdMutationOptions<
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

export function getApiTransportLightSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-light-sms', keyArgs] as const
}

export function getApiTransportLightSmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLightSmsQueryKey>
  >({
    queryKey: getApiTransportLightSmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-light-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLightSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-light-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLightSmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-light-sms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportLightSmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportLightSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-light-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportLightSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportLightSmsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
) {
  return ['api', '/api/transport-light-sms/{id}', params] as const
}

export function getApiTransportLightSmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLightSmsIdQueryKey>
  >({
    queryKey: getApiTransportLightSmsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-light-sms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLightSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLightSmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-light-sms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportLightSmsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-light-sms']>[0]) {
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
      const { data, error } = await client.api['transport-light-sms'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportLightSmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-light-sms']>[0]) {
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
      const { data, error } = await client.api['transport-light-sms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportLightSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-light-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-light-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportLightSmsIdMutationOptions<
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

export function getApiTransportLineNotifyQueryKey(
  options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-line-notify', keyArgs] as const
}

export function getApiTransportLineNotifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLineNotifyQueryKey>
  >({
    queryKey: getApiTransportLineNotifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-line-notify'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLineNotify<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-line-notify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLineNotifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-line-notify']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportLineNotifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportLineNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-line-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportLineNotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportLineNotifyIdQueryKey(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
) {
  return ['api', '/api/transport-line-notify/{id}', params] as const
}

export function getApiTransportLineNotifyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLineNotifyIdQueryKey>
  >({
    queryKey: getApiTransportLineNotifyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-line-notify'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLineNotifyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLineNotifyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-line-notify']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportLineNotifyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-line-notify']>[0]) {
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
      const { data, error } = await client.api['transport-line-notify'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportLineNotifyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-line-notify']>[0]) {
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
      const { data, error } = await client.api['transport-line-notify'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportLineNotifyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-line-notify']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-line-notify']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportLineNotifyIdMutationOptions<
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

export function getApiTransportLinkedInQueryKey(
  options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-linked-in', keyArgs] as const
}

export function getApiTransportLinkedInQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLinkedInQueryKey>
  >({
    queryKey: getApiTransportLinkedInQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-linked-in'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLinkedIn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-linked-in']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLinkedInQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-linked-in']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportLinkedInQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportLinkedIn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-linked-in']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportLinkedInMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportLinkedInIdQueryKey(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
) {
  return ['api', '/api/transport-linked-in/{id}', params] as const
}

export function getApiTransportLinkedInIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportLinkedInIdQueryKey>
  >({
    queryKey: getApiTransportLinkedInIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-linked-in'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportLinkedInId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportLinkedInIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-linked-in']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportLinkedInIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-linked-in']>[0]) {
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
      const { data, error } = await client.api['transport-linked-in'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportLinkedInIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-linked-in']>[0]) {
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
      const { data, error } = await client.api['transport-linked-in'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportLinkedInId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-linked-in']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-linked-in']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportLinkedInIdMutationOptions<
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

export function getApiTransportMailjetQueryKey(
  options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mailjet', keyArgs] as const
}

export function getApiTransportMailjetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMailjetQueryKey>
  >({
    queryKey: getApiTransportMailjetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mailjet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMailjet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mailjet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMailjetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mailjet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMailjetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMailjet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mailjet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMailjetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMailjetIdQueryKey(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
) {
  return ['api', '/api/transport-mailjet/{id}', params] as const
}

export function getApiTransportMailjetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMailjetIdQueryKey>
  >({
    queryKey: getApiTransportMailjetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mailjet'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMailjetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMailjetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mailjet']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMailjetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mailjet']>[0]) {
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
      const { data, error } = await client.api['transport-mailjet'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMailjetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mailjet']>[0]) {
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
      const { data, error } = await client.api['transport-mailjet'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMailjetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mailjet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mailjet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMailjetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMastodonQueryKey(
  options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mastodon', keyArgs] as const
}

export function getApiTransportMastodonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMastodonQueryKey>
  >({
    queryKey: getApiTransportMastodonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mastodon'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMastodon<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mastodon']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMastodonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mastodon']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMastodonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMastodon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mastodon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMastodonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMastodonIdQueryKey(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
) {
  return ['api', '/api/transport-mastodon/{id}', params] as const
}

export function getApiTransportMastodonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMastodonIdQueryKey>
  >({
    queryKey: getApiTransportMastodonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mastodon'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMastodonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMastodonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mastodon']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMastodonIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mastodon']>[0]) {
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
      const { data, error } = await client.api['transport-mastodon'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMastodonIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mastodon']>[0]) {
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
      const { data, error } = await client.api['transport-mastodon'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMastodonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mastodon']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mastodon']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMastodonIdMutationOptions<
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

export function getApiTransportMattermostQueryKey(
  options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mattermost', keyArgs] as const
}

export function getApiTransportMattermostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMattermostQueryKey>
  >({
    queryKey: getApiTransportMattermostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mattermost'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMattermost<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mattermost']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMattermostQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mattermost']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMattermostQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMattermost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mattermost']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMattermostMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMattermostIdQueryKey(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
) {
  return ['api', '/api/transport-mattermost/{id}', params] as const
}

export function getApiTransportMattermostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMattermostIdQueryKey>
  >({
    queryKey: getApiTransportMattermostIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mattermost'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMattermostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMattermostIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mattermost']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMattermostIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mattermost']>[0]) {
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
      const { data, error } = await client.api['transport-mattermost'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMattermostIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mattermost']>[0]) {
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
      const { data, error } = await client.api['transport-mattermost'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMattermostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mattermost']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mattermost']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMattermostIdMutationOptions<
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

export function getApiTransportMercureQueryKey(
  options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mercure', keyArgs] as const
}

export function getApiTransportMercureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMercureQueryKey>
  >({
    queryKey: getApiTransportMercureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mercure'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMercure<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mercure']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMercureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mercure']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMercureQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMercure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mercure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMercureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMercureIdQueryKey(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
) {
  return ['api', '/api/transport-mercure/{id}', params] as const
}

export function getApiTransportMercureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMercureIdQueryKey>
  >({
    queryKey: getApiTransportMercureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mercure'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMercureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMercureIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mercure']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMercureIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mercure']>[0]) {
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
      const { data, error } = await client.api['transport-mercure'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMercureIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mercure']>[0]) {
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
      const { data, error } = await client.api['transport-mercure'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMercureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mercure']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mercure']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMercureIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMessageBirdQueryKey(
  options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-bird', keyArgs] as const
}

export function getApiTransportMessageBirdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMessageBirdQueryKey>
  >({
    queryKey: getApiTransportMessageBirdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-message-bird'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMessageBird<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-bird']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMessageBirdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-message-bird']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMessageBirdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMessageBird<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-bird']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMessageBirdMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMessageBirdIdQueryKey(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
) {
  return ['api', '/api/transport-message-bird/{id}', params] as const
}

export function getApiTransportMessageBirdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMessageBirdIdQueryKey>
  >({
    queryKey: getApiTransportMessageBirdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-message-bird'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMessageBirdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMessageBirdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-bird']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMessageBirdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-message-bird']>[0]) {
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
      const { data, error } = await client.api['transport-message-bird'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMessageBirdIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-message-bird']>[0]) {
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
      const { data, error } = await client.api['transport-message-bird'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMessageBirdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-bird']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-message-bird']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMessageBirdIdMutationOptions<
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

export function getApiTransportMessageMediaQueryKey(
  options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-message-media', keyArgs] as const
}

export function getApiTransportMessageMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMessageMediaQueryKey>
  >({
    queryKey: getApiTransportMessageMediaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-message-media'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMessageMedia<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-message-media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMessageMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-message-media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMessageMediaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMessageMedia<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-message-media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMessageMediaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMessageMediaIdQueryKey(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
) {
  return ['api', '/api/transport-message-media/{id}', params] as const
}

export function getApiTransportMessageMediaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMessageMediaIdQueryKey>
  >({
    queryKey: getApiTransportMessageMediaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-message-media'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMessageMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMessageMediaIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-message-media']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMessageMediaIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-message-media']>[0]) {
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
      const { data, error } = await client.api['transport-message-media'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMessageMediaIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-message-media']>[0]) {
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
      const { data, error } = await client.api['transport-message-media'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMessageMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-message-media']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-message-media']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMessageMediaIdMutationOptions<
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

export function getApiTransportMicrosoftTeamsQueryKey(
  options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-microsoft-teams', keyArgs] as const
}

export function getApiTransportMicrosoftTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMicrosoftTeamsQueryKey>
  >({
    queryKey: getApiTransportMicrosoftTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-microsoft-teams'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMicrosoftTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMicrosoftTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-microsoft-teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMicrosoftTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMicrosoftTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-microsoft-teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMicrosoftTeamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMicrosoftTeamsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
) {
  return ['api', '/api/transport-microsoft-teams/{id}', params] as const
}

export function getApiTransportMicrosoftTeamsIdQueryOptions<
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
  params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMicrosoftTeamsIdQueryKey>
  >({
    queryKey: getApiTransportMicrosoftTeamsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-microsoft-teams'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMicrosoftTeamsId<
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
  params: () => Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMicrosoftTeamsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-microsoft-teams']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMicrosoftTeamsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0]) {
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
      const { data, error } = await client.api['transport-microsoft-teams'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMicrosoftTeamsIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-microsoft-teams']>[0]) {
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
      const { data, error } = await client.api['transport-microsoft-teams'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMicrosoftTeamsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-microsoft-teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-microsoft-teams']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMicrosoftTeamsIdMutationOptions<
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

export function getApiTransportMobytQueryKey(
  options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-mobyt', keyArgs] as const
}

export function getApiTransportMobytQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMobytQueryKey>
  >({
    queryKey: getApiTransportMobytQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mobyt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMobyt<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-mobyt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMobytQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-mobyt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportMobytQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportMobyt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-mobyt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportMobytMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportMobytIdQueryKey(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
) {
  return ['api', '/api/transport-mobyt/{id}', params] as const
}

export function getApiTransportMobytIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportMobytIdQueryKey>
  >({
    queryKey: getApiTransportMobytIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-mobyt'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportMobytId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportMobytIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-mobyt']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportMobytIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mobyt']>[0]) {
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
      const { data, error } = await client.api['transport-mobyt'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportMobytIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-mobyt']>[0]) {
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
      const { data, error } = await client.api['transport-mobyt'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportMobytId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-mobyt']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-mobyt']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportMobytIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOctopushQueryKey(
  options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-octopush', keyArgs] as const
}

export function getApiTransportOctopushQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOctopushQueryKey>
  >({
    queryKey: getApiTransportOctopushQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-octopush'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOctopush<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-octopush']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOctopushQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-octopush']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportOctopushQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportOctopush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-octopush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportOctopushMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOctopushIdQueryKey(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
) {
  return ['api', '/api/transport-octopush/{id}', params] as const
}

export function getApiTransportOctopushIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOctopushIdQueryKey>
  >({
    queryKey: getApiTransportOctopushIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-octopush'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOctopushId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOctopushIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-octopush']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportOctopushIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-octopush']>[0]) {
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
      const { data, error } = await client.api['transport-octopush'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportOctopushIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-octopush']>[0]) {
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
      const { data, error } = await client.api['transport-octopush'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportOctopushId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-octopush']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-octopush']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportOctopushIdMutationOptions<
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

export function getApiTransportOneSignalQueryKey(
  options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-one-signal', keyArgs] as const
}

export function getApiTransportOneSignalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOneSignalQueryKey>
  >({
    queryKey: getApiTransportOneSignalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-one-signal'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOneSignal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-one-signal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOneSignalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-one-signal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportOneSignalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportOneSignal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-one-signal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportOneSignalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOneSignalIdQueryKey(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
) {
  return ['api', '/api/transport-one-signal/{id}', params] as const
}

export function getApiTransportOneSignalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOneSignalIdQueryKey>
  >({
    queryKey: getApiTransportOneSignalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-one-signal'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOneSignalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOneSignalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-one-signal']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportOneSignalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-one-signal']>[0]) {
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
      const { data, error } = await client.api['transport-one-signal'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportOneSignalIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-one-signal']>[0]) {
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
      const { data, error } = await client.api['transport-one-signal'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportOneSignalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-one-signal']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-one-signal']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportOneSignalIdMutationOptions<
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

export function getApiTransportOpsgenieQueryKey(
  options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-opsgenie', keyArgs] as const
}

export function getApiTransportOpsgenieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOpsgenieQueryKey>
  >({
    queryKey: getApiTransportOpsgenieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-opsgenie'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOpsgenie<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOpsgenieQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-opsgenie']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportOpsgenieQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportOpsgenie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-opsgenie']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportOpsgenieMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOpsgenieIdQueryKey(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
) {
  return ['api', '/api/transport-opsgenie/{id}', params] as const
}

export function getApiTransportOpsgenieIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOpsgenieIdQueryKey>
  >({
    queryKey: getApiTransportOpsgenieIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-opsgenie'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOpsgenieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOpsgenieIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-opsgenie']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportOpsgenieIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-opsgenie']>[0]) {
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
      const { data, error } = await client.api['transport-opsgenie'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportOpsgenieIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-opsgenie']>[0]) {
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
      const { data, error } = await client.api['transport-opsgenie'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportOpsgenieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-opsgenie']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-opsgenie']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportOpsgenieIdMutationOptions<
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

export function getApiTransportOrangeSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-orange-sms', keyArgs] as const
}

export function getApiTransportOrangeSmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOrangeSmsQueryKey>
  >({
    queryKey: getApiTransportOrangeSmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-orange-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOrangeSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOrangeSmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-orange-sms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportOrangeSmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportOrangeSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-orange-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportOrangeSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOrangeSmsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
) {
  return ['api', '/api/transport-orange-sms/{id}', params] as const
}

export function getApiTransportOrangeSmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOrangeSmsIdQueryKey>
  >({
    queryKey: getApiTransportOrangeSmsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-orange-sms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOrangeSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOrangeSmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-orange-sms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportOrangeSmsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-orange-sms']>[0]) {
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
      const { data, error } = await client.api['transport-orange-sms'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportOrangeSmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-orange-sms']>[0]) {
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
      const { data, error } = await client.api['transport-orange-sms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportOrangeSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-orange-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-orange-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportOrangeSmsIdMutationOptions<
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

export function getApiTransportOvhCloudQueryKey(
  options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ovh-cloud', keyArgs] as const
}

export function getApiTransportOvhCloudQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOvhCloudQueryKey>
  >({
    queryKey: getApiTransportOvhCloudQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-ovh-cloud'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOvhCloud<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOvhCloudQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-ovh-cloud']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportOvhCloudQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportOvhCloud<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ovh-cloud']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportOvhCloudMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportOvhCloudIdQueryKey(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
) {
  return ['api', '/api/transport-ovh-cloud/{id}', params] as const
}

export function getApiTransportOvhCloudIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportOvhCloudIdQueryKey>
  >({
    queryKey: getApiTransportOvhCloudIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-ovh-cloud'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportOvhCloudId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportOvhCloudIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-ovh-cloud']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportOvhCloudIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0]) {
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
      const { data, error } = await client.api['transport-ovh-cloud'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportOvhCloudIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-ovh-cloud']>[0]) {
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
      const { data, error } = await client.api['transport-ovh-cloud'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportOvhCloudId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ovh-cloud']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-ovh-cloud']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportOvhCloudIdMutationOptions<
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

export function getApiTransportPagerDutyQueryKey(
  options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-duty', keyArgs] as const
}

export function getApiTransportPagerDutyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPagerDutyQueryKey>
  >({
    queryKey: getApiTransportPagerDutyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pager-duty'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPagerDuty<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPagerDutyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pager-duty']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPagerDutyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPagerDuty<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-duty']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPagerDutyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPagerDutyIdQueryKey(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
) {
  return ['api', '/api/transport-pager-duty/{id}', params] as const
}

export function getApiTransportPagerDutyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPagerDutyIdQueryKey>
  >({
    queryKey: getApiTransportPagerDutyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pager-duty'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPagerDutyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPagerDutyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-duty']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPagerDutyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pager-duty']>[0]) {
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
      const { data, error } = await client.api['transport-pager-duty'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPagerDutyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pager-duty']>[0]) {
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
      const { data, error } = await client.api['transport-pager-duty'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPagerDutyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-duty']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-duty']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPagerDutyIdMutationOptions<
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

export function getApiTransportPagerTreeQueryKey(
  options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pager-tree', keyArgs] as const
}

export function getApiTransportPagerTreeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPagerTreeQueryKey>
  >({
    queryKey: getApiTransportPagerTreeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pager-tree'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPagerTree<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPagerTreeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pager-tree']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPagerTreeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPagerTree<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pager-tree']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPagerTreeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPagerTreeIdQueryKey(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
) {
  return ['api', '/api/transport-pager-tree/{id}', params] as const
}

export function getApiTransportPagerTreeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPagerTreeIdQueryKey>
  >({
    queryKey: getApiTransportPagerTreeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pager-tree'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPagerTreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPagerTreeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pager-tree']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPagerTreeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pager-tree']>[0]) {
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
      const { data, error } = await client.api['transport-pager-tree'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPagerTreeIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pager-tree']>[0]) {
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
      const { data, error } = await client.api['transport-pager-tree'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPagerTreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pager-tree']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pager-tree']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPagerTreeIdMutationOptions<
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

export function getApiTransportPlivoQueryKey(
  options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-plivo', keyArgs] as const
}

export function getApiTransportPlivoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPlivoQueryKey>
  >({
    queryKey: getApiTransportPlivoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-plivo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPlivo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-plivo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPlivoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-plivo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPlivoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPlivo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-plivo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPlivoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPlivoIdQueryKey(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
) {
  return ['api', '/api/transport-plivo/{id}', params] as const
}

export function getApiTransportPlivoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPlivoIdQueryKey>
  >({
    queryKey: getApiTransportPlivoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-plivo'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPlivoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPlivoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-plivo']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPlivoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-plivo']>[0]) {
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
      const { data, error } = await client.api['transport-plivo'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPlivoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-plivo']>[0]) {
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
      const { data, error } = await client.api['transport-plivo'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPlivoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-plivo']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-plivo']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPlivoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPushbulletQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushbullet', keyArgs] as const
}

export function getApiTransportPushbulletQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushbulletQueryKey>
  >({
    queryKey: getApiTransportPushbulletQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushbullet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushbullet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushbulletQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushbullet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPushbulletQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPushbullet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushbullet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPushbulletMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPushbulletIdQueryKey(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
) {
  return ['api', '/api/transport-pushbullet/{id}', params] as const
}

export function getApiTransportPushbulletIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushbulletIdQueryKey>
  >({
    queryKey: getApiTransportPushbulletIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushbullet'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushbulletId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushbulletIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushbullet']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPushbulletIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushbullet']>[0]) {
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
      const { data, error } = await client.api['transport-pushbullet'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPushbulletIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushbullet']>[0]) {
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
      const { data, error } = await client.api['transport-pushbullet'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPushbulletId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushbullet']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushbullet']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPushbulletIdMutationOptions<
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

export function getApiTransportPushoverQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushover', keyArgs] as const
}

export function getApiTransportPushoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushoverQueryKey>
  >({
    queryKey: getApiTransportPushoverQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushover'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushover<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushover']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushover']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPushoverQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPushover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPushoverMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPushoverIdQueryKey(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
) {
  return ['api', '/api/transport-pushover/{id}', params] as const
}

export function getApiTransportPushoverIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushoverIdQueryKey>
  >({
    queryKey: getApiTransportPushoverIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushover'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushoverId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushoverIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushover']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPushoverIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushover']>[0]) {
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
      const { data, error } = await client.api['transport-pushover'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPushoverIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushover']>[0]) {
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
      const { data, error } = await client.api['transport-pushover'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPushoverId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushover']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushover']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPushoverIdMutationOptions<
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

export function getApiTransportPushyQueryKey(
  options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-pushy', keyArgs] as const
}

export function getApiTransportPushyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushyQueryKey>
  >({
    queryKey: getApiTransportPushyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-pushy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-pushy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportPushyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportPushy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-pushy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportPushyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportPushyIdQueryKey(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
) {
  return ['api', '/api/transport-pushy/{id}', params] as const
}

export function getApiTransportPushyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportPushyIdQueryKey>
  >({
    queryKey: getApiTransportPushyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-pushy'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportPushyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportPushyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-pushy']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportPushyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushy']>[0]) {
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
      const { data, error } = await client.api['transport-pushy'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportPushyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-pushy']>[0]) {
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
      const { data, error } = await client.api['transport-pushy'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportPushyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-pushy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-pushy']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportPushyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportRingCentralQueryKey(
  options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-ring-central', keyArgs] as const
}

export function getApiTransportRingCentralQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportRingCentralQueryKey>
  >({
    queryKey: getApiTransportRingCentralQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-ring-central'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportRingCentral<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-ring-central']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportRingCentralQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-ring-central']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportRingCentralQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportRingCentral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-ring-central']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportRingCentralMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportRingCentralIdQueryKey(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
) {
  return ['api', '/api/transport-ring-central/{id}', params] as const
}

export function getApiTransportRingCentralIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportRingCentralIdQueryKey>
  >({
    queryKey: getApiTransportRingCentralIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-ring-central'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportRingCentralId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportRingCentralIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-ring-central']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportRingCentralIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-ring-central']>[0]) {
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
      const { data, error } = await client.api['transport-ring-central'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportRingCentralId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportRingCentralIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-ring-central']>[0]) {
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
      const { data, error } = await client.api['transport-ring-central'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportRingCentralId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-ring-central']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-ring-central']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportRingCentralIdMutationOptions<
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

export function getApiTransportRocketChatQueryKey(
  options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-rocket-chat', keyArgs] as const
}

export function getApiTransportRocketChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportRocketChatQueryKey>
  >({
    queryKey: getApiTransportRocketChatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-rocket-chat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportRocketChat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportRocketChatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-rocket-chat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportRocketChatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportRocketChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-rocket-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportRocketChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportRocketChatIdQueryKey(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
) {
  return ['api', '/api/transport-rocket-chat/{id}', params] as const
}

export function getApiTransportRocketChatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportRocketChatIdQueryKey>
  >({
    queryKey: getApiTransportRocketChatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-rocket-chat'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportRocketChatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportRocketChatIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-rocket-chat']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportRocketChatIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-rocket-chat']>[0]) {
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
      const { data, error } = await client.api['transport-rocket-chat'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportRocketChatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportRocketChatIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-rocket-chat']>[0]) {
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
      const { data, error } = await client.api['transport-rocket-chat'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportRocketChatId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-rocket-chat']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-rocket-chat']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportRocketChatIdMutationOptions<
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

export function getApiTransportSendberryQueryKey(
  options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendberry', keyArgs] as const
}

export function getApiTransportSendberryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSendberryQueryKey>
  >({
    queryKey: getApiTransportSendberryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sendberry'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSendberry<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendberry']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSendberryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sendberry']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSendberryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSendberry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendberry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSendberryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSendberryIdQueryKey(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
) {
  return ['api', '/api/transport-sendberry/{id}', params] as const
}

export function getApiTransportSendberryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSendberryIdQueryKey>
  >({
    queryKey: getApiTransportSendberryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sendberry'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSendberryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSendberryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendberry']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSendberryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sendberry']>[0]) {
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
      const { data, error } = await client.api['transport-sendberry'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSendberryIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sendberry']>[0]) {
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
      const { data, error } = await client.api['transport-sendberry'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSendberryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendberry']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sendberry']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSendberryIdMutationOptions<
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

export function getApiTransportSendinblueQueryKey(
  options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sendinblue', keyArgs] as const
}

export function getApiTransportSendinblueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSendinblueQueryKey>
  >({
    queryKey: getApiTransportSendinblueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sendinblue'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSendinblue<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSendinblueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sendinblue']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSendinblueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSendinblue<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sendinblue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSendinblueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSendinblueIdQueryKey(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
) {
  return ['api', '/api/transport-sendinblue/{id}', params] as const
}

export function getApiTransportSendinblueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSendinblueIdQueryKey>
  >({
    queryKey: getApiTransportSendinblueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sendinblue'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSendinblueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSendinblueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sendinblue']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSendinblueIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sendinblue']>[0]) {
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
      const { data, error } = await client.api['transport-sendinblue'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSendinblueIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sendinblue']>[0]) {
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
      const { data, error } = await client.api['transport-sendinblue'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSendinblueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sendinblue']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sendinblue']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSendinblueIdMutationOptions<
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

export function getApiTransportSimpleTextinQueryKey(
  options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-simple-textin', keyArgs] as const
}

export function getApiTransportSimpleTextinQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSimpleTextinQueryKey>
  >({
    queryKey: getApiTransportSimpleTextinQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-simple-textin'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSimpleTextin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSimpleTextinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-simple-textin']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSimpleTextinQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSimpleTextin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-simple-textin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSimpleTextinMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSimpleTextinIdQueryKey(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
) {
  return ['api', '/api/transport-simple-textin/{id}', params] as const
}

export function getApiTransportSimpleTextinIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSimpleTextinIdQueryKey>
  >({
    queryKey: getApiTransportSimpleTextinIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-simple-textin'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSimpleTextinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSimpleTextinIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-simple-textin']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSimpleTextinIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-simple-textin']>[0]) {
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
      const { data, error } = await client.api['transport-simple-textin'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSimpleTextinIdMutationOptions<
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
>(params: Parameters<(typeof client.api)['transport-simple-textin']>[0]) {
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
      const { data, error } = await client.api['transport-simple-textin'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSimpleTextinId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['transport-simple-textin']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-simple-textin']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSimpleTextinIdMutationOptions<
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

export function getApiTransportSinchQueryKey(
  options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sinch', keyArgs] as const
}

export function getApiTransportSinchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSinchQueryKey>
  >({
    queryKey: getApiTransportSinchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sinch'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSinch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sinch']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSinchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sinch']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSinchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSinch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sinch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSinchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSinchIdQueryKey(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
) {
  return ['api', '/api/transport-sinch/{id}', params] as const
}

export function getApiTransportSinchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSinchIdQueryKey>
  >({
    queryKey: getApiTransportSinchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sinch'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSinchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSinchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sinch']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSinchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sinch']>[0]) {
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
      const { data, error } = await client.api['transport-sinch'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSinchIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sinch']>[0]) {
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
      const { data, error } = await client.api['transport-sinch'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSinchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sinch']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sinch']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSinchIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSlackQueryKey(
  options?: Parameters<(typeof client.api)['transport-slack']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-slack', keyArgs] as const
}

export function getApiTransportSlackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-slack']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSlackQueryKey>
  >({
    queryKey: getApiTransportSlackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-slack'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSlack<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-slack']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSlackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-slack']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSlackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSlack<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-slack']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSlackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSlackIdQueryKey(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
) {
  return ['api', '/api/transport-slack/{id}', params] as const
}

export function getApiTransportSlackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-slack']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSlackIdQueryKey>
  >({
    queryKey: getApiTransportSlackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-slack'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSlackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-slack']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSlackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-slack']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSlackIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-slack']>[0]) {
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
      const { data, error } = await client.api['transport-slack'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-slack']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSlackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-slack']>[0]) {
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
      const { data, error } = await client.api['transport-slack'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSlackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-slack']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-slack']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSlackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsBiurasQueryKey(
  options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-biuras', keyArgs] as const
}

export function getApiTransportSmsBiurasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsBiurasQueryKey>
  >({
    queryKey: getApiTransportSmsBiurasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms-biuras'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsBiuras<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsBiurasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms-biuras']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSmsBiurasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSmsBiuras<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-biuras']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSmsBiurasMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsBiurasIdQueryKey(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
) {
  return ['api', '/api/transport-sms-biuras/{id}', params] as const
}

export function getApiTransportSmsBiurasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsBiurasIdQueryKey>
  >({
    queryKey: getApiTransportSmsBiurasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms-biuras'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsBiurasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsBiurasIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-biuras']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSmsBiurasIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms-biuras']>[0]) {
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
      const { data, error } = await client.api['transport-sms-biuras'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSmsBiurasIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms-biuras']>[0]) {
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
      const { data, error } = await client.api['transport-sms-biuras'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSmsBiurasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-biuras']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-biuras']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSmsBiurasIdMutationOptions<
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

export function getApiTransportSmsFactorQueryKey(
  options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms-factor', keyArgs] as const
}

export function getApiTransportSmsFactorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsFactorQueryKey>
  >({
    queryKey: getApiTransportSmsFactorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms-factor'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsFactor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsFactorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms-factor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSmsFactorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSmsFactor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms-factor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSmsFactorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsFactorIdQueryKey(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
) {
  return ['api', '/api/transport-sms-factor/{id}', params] as const
}

export function getApiTransportSmsFactorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsFactorIdQueryKey>
  >({
    queryKey: getApiTransportSmsFactorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms-factor'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsFactorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsFactorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms-factor']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSmsFactorIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms-factor']>[0]) {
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
      const { data, error } = await client.api['transport-sms-factor'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSmsFactorIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms-factor']>[0]) {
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
      const { data, error } = await client.api['transport-sms-factor'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSmsFactorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms-factor']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms-factor']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSmsFactorIdMutationOptions<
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

export function getApiTransportSms77QueryKey(
  options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-sms77', keyArgs] as const
}

export function getApiTransportSms77QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSms77QueryKey>
  >({
    queryKey: getApiTransportSms77QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms77'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSms77<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-sms77']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSms77QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-sms77']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSms77QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSms77<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-sms77']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSms77MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSms77IdQueryKey(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
) {
  return ['api', '/api/transport-sms77/{id}', params] as const
}

export function getApiTransportSms77IdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSms77IdQueryKey>
  >({
    queryKey: getApiTransportSms77IdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-sms77'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSms77Id<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSms77IdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-sms77']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSms77IdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms77']>[0]) {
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
      const { data, error } = await client.api['transport-sms77'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSms77IdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-sms77']>[0]) {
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
      const { data, error } = await client.api['transport-sms77'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSms77Id<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-sms77']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-sms77']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSms77IdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsapiQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsapi', keyArgs] as const
}

export function getApiTransportSmsapiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsapiQueryKey>
  >({
    queryKey: getApiTransportSmsapiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsapi'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsapi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsapi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsapiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsapi']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSmsapiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSmsapi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsapi']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSmsapiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsapiIdQueryKey(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
) {
  return ['api', '/api/transport-smsapi/{id}', params] as const
}

export function getApiTransportSmsapiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsapiIdQueryKey>
  >({
    queryKey: getApiTransportSmsapiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsapi'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsapiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsapiIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsapi']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSmsapiIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsapi']>[0]) {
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
      const { data, error } = await client.api['transport-smsapi'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSmsapiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsapi']>[0]) {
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
      const { data, error } = await client.api['transport-smsapi'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSmsapiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsapi']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsapi']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSmsapiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmscQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsc', keyArgs] as const
}

export function getApiTransportSmscQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmscQueryKey>
  >({
    queryKey: getApiTransportSmscQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsc'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsc<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsc']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmscQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsc']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSmscQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSmsc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsc']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSmscMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmscIdQueryKey(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
) {
  return ['api', '/api/transport-smsc/{id}', params] as const
}

export function getApiTransportSmscIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmscIdQueryKey>
  >({
    queryKey: getApiTransportSmscIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsc'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmscId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmscIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsc']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSmscIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsc']>[0]) {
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
      const { data, error } = await client.api['transport-smsc'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSmscIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsc']>[0]) {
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
      const { data, error } = await client.api['transport-smsc'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSmscId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsc']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsc']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSmscIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsmodeQueryKey(
  options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-smsmode', keyArgs] as const
}

export function getApiTransportSmsmodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsmodeQueryKey>
  >({
    queryKey: getApiTransportSmsmodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsmode'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsmode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-smsmode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsmodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-smsmode']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSmsmodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSmsmode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-smsmode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSmsmodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSmsmodeIdQueryKey(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
) {
  return ['api', '/api/transport-smsmode/{id}', params] as const
}

export function getApiTransportSmsmodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSmsmodeIdQueryKey>
  >({
    queryKey: getApiTransportSmsmodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-smsmode'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSmsmodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSmsmodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-smsmode']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSmsmodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsmode']>[0]) {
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
      const { data, error } = await client.api['transport-smsmode'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSmsmodeIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-smsmode']>[0]) {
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
      const { data, error } = await client.api['transport-smsmode'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSmsmodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-smsmode']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-smsmode']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSmsmodeIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSpotHitQueryKey(
  options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-spot-hit', keyArgs] as const
}

export function getApiTransportSpotHitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSpotHitQueryKey>
  >({
    queryKey: getApiTransportSpotHitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-spot-hit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSpotHit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSpotHitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-spot-hit']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportSpotHitQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportSpotHit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-spot-hit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportSpotHitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportSpotHitIdQueryKey(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
) {
  return ['api', '/api/transport-spot-hit/{id}', params] as const
}

export function getApiTransportSpotHitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportSpotHitIdQueryKey>
  >({
    queryKey: getApiTransportSpotHitIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-spot-hit'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportSpotHitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportSpotHitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-spot-hit']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportSpotHitIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-spot-hit']>[0]) {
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
      const { data, error } = await client.api['transport-spot-hit'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportSpotHitIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-spot-hit']>[0]) {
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
      const { data, error } = await client.api['transport-spot-hit'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportSpotHitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-spot-hit']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-spot-hit']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportSpotHitIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTelegramQueryKey(
  options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telegram', keyArgs] as const
}

export function getApiTransportTelegramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTelegramQueryKey>
  >({
    queryKey: getApiTransportTelegramQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-telegram'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTelegram<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telegram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTelegramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-telegram']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTelegramQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTelegram<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telegram']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTelegramMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTelegramIdQueryKey(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
) {
  return ['api', '/api/transport-telegram/{id}', params] as const
}

export function getApiTransportTelegramIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTelegramIdQueryKey>
  >({
    queryKey: getApiTransportTelegramIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-telegram'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTelegramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTelegramIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-telegram']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTelegramIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-telegram']>[0]) {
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
      const { data, error } = await client.api['transport-telegram'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTelegramIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-telegram']>[0]) {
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
      const { data, error } = await client.api['transport-telegram'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTelegramId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telegram']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-telegram']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTelegramIdMutationOptions<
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

export function getApiTransportTelnyxQueryKey(
  options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-telnyx', keyArgs] as const
}

export function getApiTransportTelnyxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTelnyxQueryKey>
  >({
    queryKey: getApiTransportTelnyxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-telnyx'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTelnyx<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-telnyx']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTelnyxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-telnyx']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTelnyxQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTelnyx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-telnyx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTelnyxMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTelnyxIdQueryKey(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
) {
  return ['api', '/api/transport-telnyx/{id}', params] as const
}

export function getApiTransportTelnyxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTelnyxIdQueryKey>
  >({
    queryKey: getApiTransportTelnyxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-telnyx'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTelnyxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTelnyxIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-telnyx']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTelnyxIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-telnyx']>[0]) {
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
      const { data, error } = await client.api['transport-telnyx'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTelnyxIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-telnyx']>[0]) {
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
      const { data, error } = await client.api['transport-telnyx'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTelnyxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-telnyx']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-telnyx']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTelnyxIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTermiiQueryKey(
  options?: Parameters<(typeof client.api)['transport-termii']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-termii', keyArgs] as const
}

export function getApiTransportTermiiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-termii']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTermiiQueryKey>
  >({
    queryKey: getApiTransportTermiiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-termii'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTermii<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-termii']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTermiiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-termii']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTermiiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTermii<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-termii']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTermiiMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTermiiIdQueryKey(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
) {
  return ['api', '/api/transport-termii/{id}', params] as const
}

export function getApiTransportTermiiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-termii']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTermiiIdQueryKey>
  >({
    queryKey: getApiTransportTermiiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-termii'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTermiiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-termii']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTermiiIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-termii']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTermiiIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-termii']>[0]) {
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
      const { data, error } = await client.api['transport-termii'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-termii']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTermiiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-termii']>[0]) {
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
      const { data, error } = await client.api['transport-termii'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTermiiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-termii']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-termii']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTermiiIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTrelloQueryKey(
  options?: Parameters<(typeof client.api)['transport-trello']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-trello', keyArgs] as const
}

export function getApiTransportTrelloQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-trello']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTrelloQueryKey>
  >({
    queryKey: getApiTransportTrelloQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-trello'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTrello<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-trello']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTrelloQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-trello']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTrelloQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTrello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-trello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTrelloMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTrelloIdQueryKey(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
) {
  return ['api', '/api/transport-trello/{id}', params] as const
}

export function getApiTransportTrelloIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-trello']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTrelloIdQueryKey>
  >({
    queryKey: getApiTransportTrelloIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-trello'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTrelloId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-trello']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTrelloIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-trello']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTrelloIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-trello']>[0]) {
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
      const { data, error } = await client.api['transport-trello'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-trello']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTrelloIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-trello']>[0]) {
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
      const { data, error } = await client.api['transport-trello'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTrelloId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-trello']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-trello']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTrelloIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTurboSmsQueryKey(
  options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-turbo-sms', keyArgs] as const
}

export function getApiTransportTurboSmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTurboSmsQueryKey>
  >({
    queryKey: getApiTransportTurboSmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-turbo-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTurboSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTurboSmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-turbo-sms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTurboSmsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTurboSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-turbo-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTurboSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTurboSmsIdQueryKey(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
) {
  return ['api', '/api/transport-turbo-sms/{id}', params] as const
}

export function getApiTransportTurboSmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTurboSmsIdQueryKey>
  >({
    queryKey: getApiTransportTurboSmsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-turbo-sms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTurboSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTurboSmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-turbo-sms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTurboSmsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-turbo-sms']>[0]) {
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
      const { data, error } = await client.api['transport-turbo-sms'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTurboSmsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-turbo-sms']>[0]) {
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
      const { data, error } = await client.api['transport-turbo-sms'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTurboSmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-turbo-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-turbo-sms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTurboSmsIdMutationOptions<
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

export function getApiTransportTwilioQueryKey(
  options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twilio', keyArgs] as const
}

export function getApiTransportTwilioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTwilioQueryKey>
  >({
    queryKey: getApiTransportTwilioQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-twilio'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTwilio<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twilio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTwilioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-twilio']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTwilioQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTwilio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twilio']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTwilioMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTwilioIdQueryKey(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
) {
  return ['api', '/api/transport-twilio/{id}', params] as const
}

export function getApiTransportTwilioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTwilioIdQueryKey>
  >({
    queryKey: getApiTransportTwilioIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-twilio'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTwilioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTwilioIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-twilio']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTwilioIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-twilio']>[0]) {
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
      const { data, error } = await client.api['transport-twilio'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTwilioIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-twilio']>[0]) {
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
      const { data, error } = await client.api['transport-twilio'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTwilioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twilio']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-twilio']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTwilioIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTwitterQueryKey(
  options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-twitter', keyArgs] as const
}

export function getApiTransportTwitterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTwitterQueryKey>
  >({
    queryKey: getApiTransportTwitterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-twitter'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTwitter<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-twitter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTwitterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-twitter']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportTwitterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportTwitter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-twitter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportTwitterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportTwitterIdQueryKey(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
) {
  return ['api', '/api/transport-twitter/{id}', params] as const
}

export function getApiTransportTwitterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportTwitterIdQueryKey>
  >({
    queryKey: getApiTransportTwitterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-twitter'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportTwitterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportTwitterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-twitter']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportTwitterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-twitter']>[0]) {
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
      const { data, error } = await client.api['transport-twitter'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportTwitterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-twitter']>[0]) {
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
      const { data, error } = await client.api['transport-twitter'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportTwitterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-twitter']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-twitter']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportTwitterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportVonageQueryKey(
  options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-vonage', keyArgs] as const
}

export function getApiTransportVonageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportVonageQueryKey>
  >({
    queryKey: getApiTransportVonageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-vonage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportVonage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-vonage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportVonageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-vonage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportVonageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportVonage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-vonage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportVonageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportVonageIdQueryKey(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
) {
  return ['api', '/api/transport-vonage/{id}', params] as const
}

export function getApiTransportVonageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportVonageIdQueryKey>
  >({
    queryKey: getApiTransportVonageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-vonage'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportVonageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportVonageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-vonage']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportVonageIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-vonage']>[0]) {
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
      const { data, error } = await client.api['transport-vonage'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportVonageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-vonage']>[0]) {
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
      const { data, error } = await client.api['transport-vonage'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportVonageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-vonage']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-vonage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportVonageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportWebhookQueryKey(
  options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-webhook', keyArgs] as const
}

export function getApiTransportWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportWebhookQueryKey>
  >({
    queryKey: getApiTransportWebhookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-webhook'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportWebhook<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-webhook']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportWebhookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-webhook']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportWebhookQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportWebhookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportWebhookIdQueryKey(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
) {
  return ['api', '/api/transport-webhook/{id}', params] as const
}

export function getApiTransportWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportWebhookIdQueryKey>
  >({
    queryKey: getApiTransportWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-webhook'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportWebhookIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-webhook']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportWebhookIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-webhook']>[0]) {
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
      const { data, error } = await client.api['transport-webhook'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-webhook']>[0]) {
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
      const { data, error } = await client.api['transport-webhook'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-webhook']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-webhook']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportYunpianQueryKey(
  options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-yunpian', keyArgs] as const
}

export function getApiTransportYunpianQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportYunpianQueryKey>
  >({
    queryKey: getApiTransportYunpianQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-yunpian'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportYunpian<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-yunpian']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportYunpianQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-yunpian']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportYunpianQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportYunpian<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-yunpian']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportYunpianMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportYunpianIdQueryKey(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
) {
  return ['api', '/api/transport-yunpian/{id}', params] as const
}

export function getApiTransportYunpianIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportYunpianIdQueryKey>
  >({
    queryKey: getApiTransportYunpianIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-yunpian'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportYunpianId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportYunpianIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-yunpian']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportYunpianIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-yunpian']>[0]) {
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
      const { data, error } = await client.api['transport-yunpian'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportYunpianIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-yunpian']>[0]) {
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
      const { data, error } = await client.api['transport-yunpian'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportYunpianId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-yunpian']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-yunpian']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportYunpianIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportZendeskQueryKey(
  options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zendesk', keyArgs] as const
}

export function getApiTransportZendeskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportZendeskQueryKey>
  >({
    queryKey: getApiTransportZendeskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-zendesk'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportZendesk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zendesk']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportZendeskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-zendesk']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportZendeskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportZendesk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zendesk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportZendeskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportZendeskIdQueryKey(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
) {
  return ['api', '/api/transport-zendesk/{id}', params] as const
}

export function getApiTransportZendeskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportZendeskIdQueryKey>
  >({
    queryKey: getApiTransportZendeskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-zendesk'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportZendeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportZendeskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-zendesk']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportZendeskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-zendesk']>[0]) {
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
      const { data, error } = await client.api['transport-zendesk'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportZendeskIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-zendesk']>[0]) {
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
      const { data, error } = await client.api['transport-zendesk'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportZendeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zendesk']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-zendesk']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportZendeskIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportZulipQueryKey(
  options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transport-zulip', keyArgs] as const
}

export function getApiTransportZulipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportZulipQueryKey>
  >({
    queryKey: getApiTransportZulipQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-zulip'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportZulip<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['transport-zulip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportZulipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['transport-zulip']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransportZulipQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiTransportZulip<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['transport-zulip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTransportZulipMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiTransportZulipIdQueryKey(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
) {
  return ['api', '/api/transport-zulip/{id}', params] as const
}

export function getApiTransportZulipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransportZulipIdQueryKey>
  >({
    queryKey: getApiTransportZulipIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['transport-zulip'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTransportZulipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTransportZulipIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['transport-zulip']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTransportZulipIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-zulip']>[0]) {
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
      const { data, error } = await client.api['transport-zulip'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTransportZulipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['transport-zulip']>[0]) {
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
      const { data, error } = await client.api['transport-zulip'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiTransportZulipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['transport-zulip']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['transport-zulip']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiTransportZulipIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUserAccountQueryKey(
  options?: Parameters<(typeof client.api)['user-account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account', keyArgs] as const
}

export function getApiUserAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-account']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api)['user-account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserAccountQueryKey>
  >({
    queryKey: getApiUserAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-account'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['user-account']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-account']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserAccountLevelCodeQueryKey(
  options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user-account-level-code', keyArgs] as const
}

export function getApiUserAccountLevelCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserAccountLevelCodeQueryKey>
  >({
    queryKey: getApiUserAccountLevelCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-account-level-code'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserAccountLevelCode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['user-account-level-code']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserAccountLevelCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['user-account-level-code']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserAccountLevelCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserAccountLevelCodeIdQueryKey(
  params: Parameters<(typeof client.api)['user-account-level-code']>[0],
) {
  return ['api', '/api/user-account-level-code/{id}', params] as const
}

export function getApiUserAccountLevelCodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account-level-code']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserAccountLevelCodeIdQueryKey>
  >({
    queryKey: getApiUserAccountLevelCodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-account-level-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserAccountLevelCodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['user-account-level-code']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account-level-code']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserAccountLevelCodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-account-level-code']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserAccountLevelCodeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiUserAccountIdQueryKey(
  params: Parameters<(typeof client.api)['user-account']>[0],
) {
  return ['api', '/api/user-account/{id}', params] as const
}

export function getApiUserAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['user-account']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserAccountIdQueryKey>
  >({
    queryKey: getApiUserAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['user-account'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['user-account']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['user-account']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<(typeof client.api)['user-account']>[0]) {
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
      const { data, error } = await client.api['user-account'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUserAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['user-account']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['user-account']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiUserAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
