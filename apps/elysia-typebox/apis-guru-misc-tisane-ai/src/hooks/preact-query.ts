import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getHypernymsKey() {
  return ['hypernyms'] as const
}

export function getHyponymsKey() {
  return ['hyponyms'] as const
}

export function getInflectionsKey() {
  return ['inflections'] as const
}

export function getLmKey() {
  return ['lm'] as const
}

export function getSensesKey() {
  return ['senses'] as const
}

export function getValuesKey() {
  return ['values'] as const
}

export function getHypernymsQueryKey(options?: Parameters<typeof client.hypernyms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hypernyms', '/hypernyms', keyArgs] as const
}

export function getHypernymsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypernyms.get>>['error'], null>,
>(options?: Parameters<typeof client.hypernyms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHypernymsQueryKey>
  >({
    queryKey: getHypernymsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hypernyms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHypernyms<
  TData = Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypernyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHypernymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hypernyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHypernymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHypernyms<
  TData = Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypernyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHypernymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hypernyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHypernymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHyponymsQueryKey(options?: Parameters<typeof client.hyponyms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hyponyms', '/hyponyms', keyArgs] as const
}

export function getHyponymsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyponyms.get>>['error'], null>,
>(options?: Parameters<typeof client.hyponyms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHyponymsQueryKey>
  >({
    queryKey: getHyponymsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hyponyms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHyponyms<
  TData = Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyponyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHyponymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hyponyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHyponymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHyponyms<
  TData = Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyponyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHyponymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hyponyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHyponymsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInflectionsQueryKey(options?: Parameters<typeof client.inflections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inflections', '/inflections', keyArgs] as const
}

export function getInflectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inflections.get>>['error'], null>,
>(options?: Parameters<typeof client.inflections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInflectionsQueryKey>
  >({
    queryKey: getInflectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inflections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInflections<
  TData = Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inflections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInflectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inflections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInflectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInflections<
  TData = Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inflections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInflectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inflections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInflectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLmFamilyQueryKey(options?: Parameters<typeof client.lm.family.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lm', '/lm/family', keyArgs] as const
}

export function getLmFamilyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lm.family.get>>['error'], null>,
>(options?: Parameters<typeof client.lm.family.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLmFamilyQueryKey>
  >({
    queryKey: getLmFamilyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lm.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLmFamily<
  TData = Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lm.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLmFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lm.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLmFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLmFamily<
  TData = Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lm.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLmFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lm.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLmFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSensesQueryKey(options?: Parameters<typeof client.senses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senses', '/senses', keyArgs] as const
}

export function getSensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senses.get>>['error'], null>,
>(options?: Parameters<typeof client.senses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSensesQueryKey>
  >({
    queryKey: getSensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenses<
  TData = Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSenses<
  TData = Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getValuesQueryKey(options?: Parameters<typeof client.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['values', '/values', keyArgs] as const
}

export function getValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.values.get>>['error'], null>,
>(options?: Parameters<typeof client.values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getValuesQueryKey>
  >({
    queryKey: getValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValues<
  TData = Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValues<
  TData = Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
