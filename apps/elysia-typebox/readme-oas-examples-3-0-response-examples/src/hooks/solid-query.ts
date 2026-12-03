import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getExampleKey() {
  return ['example'] as const
}

export function getExamplesKey() {
  return ['examples'] as const
}

export function getExampleQueryKey() {
  return ['example', '/example'] as const
}

export function getExampleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.example.get>>['error'], null>,
>(options?: Parameters<typeof client.example.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExampleQueryKey>
  >({
    queryKey: getExampleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.example.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExample<
  TData = Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.example.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.example.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExampleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.example.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExampleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getExamplesQueryKey() {
  return ['examples', '/examples'] as const
}

export function getExamplesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.examples.get>>['error'], null>,
>(options?: Parameters<typeof client.examples.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExamplesQueryKey>
  >({
    queryKey: getExamplesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExamples<
  TData = Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.examples.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.examples.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExamplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.examples.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExamplesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
