import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSequenceKey() {
  return ['sequence'] as const
}

export function getSequenceServiceInfoQueryKey() {
  return ['sequence', '/sequence/service-info'] as const
}

export function getSequenceServiceInfoQueryOptions(
  options?: Parameters<(typeof client.sequence)['service-info']['get']>[0],
) {
  return {
    queryKey: getSequenceServiceInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sequence['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSequenceServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSequenceServiceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sequence)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSequenceServiceInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sequence['service-info'].get({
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

export function getSequenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
  options?: Parameters<ReturnType<typeof client.sequence>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sequence', '/sequence/{id}', toValue(params), keyArgs] as const
}

export function getSequenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
  options?: Parameters<ReturnType<typeof client.sequence>['get']>[0],
) {
  return {
    queryKey: computed(() => getSequenceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sequence(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSequenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSequenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sequence>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSequenceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sequence(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSequenceIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
) {
  return ['sequence', '/sequence/{id}/metadata', toValue(params)] as const
}

export function getSequenceIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
  options?: Parameters<ReturnType<typeof client.sequence>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getSequenceIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sequence(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSequenceIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sequence>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSequenceIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sequence>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSequenceIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sequence(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
