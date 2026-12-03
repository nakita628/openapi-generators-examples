import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1StatusBuildinfoQueryKey() {
  return ['api', '/api/v1/status/buildinfo'] as const
}

export function getApiV1StatusBuildinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.status.buildinfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusBuildinfoQueryKey>
  >({
    queryKey: getApiV1StatusBuildinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.buildinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1StatusBuildinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1StatusBuildinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.buildinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1StatusBuildinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1StatusConfigQueryKey() {
  return ['api', '/api/v1/status/config'] as const
}

export function getApiV1StatusConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.status.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.status.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusConfigQueryKey>
  >({
    queryKey: getApiV1StatusConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1StatusConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1StatusConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1StatusConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1StatusConfigDefaultQueryKey() {
  return ['api', '/api/v1/status/config/default'] as const
}

export function getApiV1StatusConfigDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.status.config.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusConfigDefaultQueryKey>
  >({
    queryKey: getApiV1StatusConfigDefaultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.config.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1StatusConfigDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1StatusConfigDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.default.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1StatusConfigDefaultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1StatusConfigDiffQueryKey() {
  return ['api', '/api/v1/status/config/diff'] as const
}

export function getApiV1StatusConfigDiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.status.config.diff.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatusConfigDiffQueryKey>
  >({
    queryKey: getApiV1StatusConfigDiffQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.status.config.diff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1StatusConfigDiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1StatusConfigDiffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.diff.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1StatusConfigDiffQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
