import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.advanced.async>[0]>,
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/async/{format}', toValue(params), keyArgs] as const
}

export function getAdvancedAsyncFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced.async>[0]>,
  options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdvancedAsyncFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.advanced
        .async(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdvancedAsyncFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced.async>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced.async>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdvancedAsyncFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced.async>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdvancedAsyncFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.advanced
          .async(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdvancedFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced/{format}', toValue(params), keyArgs] as const
}

export function getAdvancedFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdvancedFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .advanced(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdvancedFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdvancedFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdvancedFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .advanced(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBasicFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.basic>[0]>,
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['basic', '/basic/{format}', toValue(params), keyArgs] as const
}

export function getBasicFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.basic>[0]>,
  options: Parameters<ReturnType<typeof client.basic>['get']>[0],
) {
  return {
    queryKey: computed(() => getBasicFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .basic(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBasicFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.basic>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.basic>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBasicFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.basic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBasicFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .basic(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStandardFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.standard>[0]>,
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standard', '/standard/{format}', toValue(params), keyArgs] as const
}

export function getStandardFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.standard>[0]>,
  options: Parameters<ReturnType<typeof client.standard>['get']>[0],
) {
  return {
    queryKey: computed(() => getStandardFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .standard(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStandardFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.standard>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.standard>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStandardFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.standard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStandardFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .standard(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
