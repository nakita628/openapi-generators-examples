import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdvancedKey() {
  return ['advanced'] as const
}

export function getBasicKey() {
  return ['basic'] as const
}

export function getStandardKey() {
  return ['standard'] as const
}

export function getAdvancedAsyncFormatQueryKey(
  params: Parameters<typeof client.advanced.async>[0],
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/async/{format}', params, keyArgs] as const
}

export function getAdvancedAsyncFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advanced.async>[0],
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedAsyncFormatQueryKey>
  >({
    queryKey: getAdvancedAsyncFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advanced
        .async(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdvancedAsyncFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.advanced.async>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdvancedAsyncFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdvancedAsyncFormatQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdvancedFormatQueryKey(
  params: Parameters<typeof client.advanced>[0],
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/{format}', params, keyArgs] as const
}

export function getAdvancedFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedFormatQueryKey>
  >({
    queryKey: getAdvancedFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .advanced(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdvancedFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.advanced>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdvancedFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdvancedFormatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getBasicFormatQueryKey(
  params: Parameters<typeof client.basic>[0],
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['basic', '/basic/{format}', params, keyArgs] as const
}

export function getBasicFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.basic>[0],
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBasicFormatQueryKey>
  >({
    queryKey: getBasicFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .basic(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBasicFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.basic>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBasicFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.basic>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBasicFormatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStandardFormatQueryKey(
  params: Parameters<typeof client.standard>[0],
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standard', '/standard/{format}', params, keyArgs] as const
}

export function getStandardFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.standard>[0],
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStandardFormatQueryKey>
  >({
    queryKey: getStandardFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .standard(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStandardFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.standard>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStandardFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.standard>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStandardFormatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
