import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1StatusBuildinfoQueryKey() {
  return ['api', '/api/v1/status/buildinfo'] as const
}

export function getApiV1StatusBuildinfoQueryOptions(
  options?: Parameters<typeof client.api.v1.status.buildinfo.get>[0],
) {
  return {
    queryKey: getApiV1StatusBuildinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.status.buildinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatusBuildinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.buildinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatusBuildinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.buildinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatusBuildinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.status.buildinfo.get({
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

export function getApiV1StatusConfigQueryKey() {
  return ['api', '/api/v1/status/config'] as const
}

export function getApiV1StatusConfigQueryOptions(
  options?: Parameters<typeof client.api.v1.status.config.get>[0],
) {
  return {
    queryKey: getApiV1StatusConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.status.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatusConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatusConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatusConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.status.config.get({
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

export function getApiV1StatusConfigDefaultQueryKey() {
  return ['api', '/api/v1/status/config/default'] as const
}

export function getApiV1StatusConfigDefaultQueryOptions(
  options?: Parameters<typeof client.api.v1.status.config.default.get>[0],
) {
  return {
    queryKey: getApiV1StatusConfigDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.status.config.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatusConfigDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatusConfigDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatusConfigDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.status.config.default.get({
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

export function getApiV1StatusConfigDiffQueryKey() {
  return ['api', '/api/v1/status/config/diff'] as const
}

export function getApiV1StatusConfigDiffQueryOptions(
  options?: Parameters<typeof client.api.v1.status.config.diff.get>[0],
) {
  return {
    queryKey: getApiV1StatusConfigDiffQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.status.config.diff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatusConfigDiff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.status.config.diff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatusConfigDiffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.status.config.diff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatusConfigDiffQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.status.config.diff.get({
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
