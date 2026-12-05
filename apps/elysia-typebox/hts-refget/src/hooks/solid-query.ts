import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSequenceKey() {
  return ['sequence'] as const
}

export function getSequenceServiceInfoQueryKey() {
  return ['sequence', '/sequence/service-info'] as const
}

export function getSequenceServiceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.sequence)['service-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSequenceServiceInfoQueryKey>
  >({
    queryKey: getSequenceServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sequence['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSequenceServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sequence)['service-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSequenceServiceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sequence)['service-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSequenceServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSequenceIdQueryKey(
  params: Parameters<typeof client.sequence>[0],
  options?: Parameters<ReturnType<typeof client.sequence>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sequence', '/sequence/{id}', params, keyArgs] as const
}

export function getSequenceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sequence>[0],
  options?: Parameters<ReturnType<typeof client.sequence>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSequenceIdQueryKey>
  >({
    queryKey: getSequenceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sequence(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSequenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sequence>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSequenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sequence>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSequenceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSequenceIdMetadataQueryKey(params: Parameters<typeof client.sequence>[0]) {
  return ['sequence', '/sequence/{id}/metadata', params] as const
}

export function getSequenceIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sequence>[0],
  options?: Parameters<ReturnType<typeof client.sequence>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSequenceIdMetadataQueryKey>
  >({
    queryKey: getSequenceIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sequence(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSequenceIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sequence>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sequence>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSequenceIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sequence>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSequenceIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
