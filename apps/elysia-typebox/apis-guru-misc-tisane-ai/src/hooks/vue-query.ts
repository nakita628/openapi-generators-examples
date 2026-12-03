import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getHypernymsQueryOptions(options?: Parameters<typeof client.hypernyms.get>[0]) {
  return {
    queryKey: getHypernymsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hypernyms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHypernyms<
  TData = Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypernyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hypernyms.get>>, { error: null }>['data'],
          ReturnType<typeof getHypernymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hypernyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHypernymsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hypernyms.get({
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

export function getHyponymsQueryKey(options?: Parameters<typeof client.hyponyms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hyponyms', '/hyponyms', keyArgs] as const
}

export function getHyponymsQueryOptions(options?: Parameters<typeof client.hyponyms.get>[0]) {
  return {
    queryKey: getHyponymsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hyponyms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHyponyms<
  TData = Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hyponyms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hyponyms.get>>, { error: null }>['data'],
          ReturnType<typeof getHyponymsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hyponyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHyponymsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hyponyms.get({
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

export function getInflectionsQueryKey(options?: Parameters<typeof client.inflections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inflections', '/inflections', keyArgs] as const
}

export function getInflectionsQueryOptions(options?: Parameters<typeof client.inflections.get>[0]) {
  return {
    queryKey: getInflectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inflections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInflections<
  TData = Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inflections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inflections.get>>, { error: null }>['data'],
          ReturnType<typeof getInflectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inflections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInflectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inflections.get({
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

export function getLmFamilyQueryKey(options?: Parameters<typeof client.lm.family.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lm', '/lm/family', keyArgs] as const
}

export function getLmFamilyQueryOptions(options?: Parameters<typeof client.lm.family.get>[0]) {
  return {
    queryKey: getLmFamilyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lm.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLmFamily<
  TData = Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lm.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lm.family.get>>, { error: null }>['data'],
          ReturnType<typeof getLmFamilyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lm.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLmFamilyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lm.family.get({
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

export function getSensesQueryKey(options?: Parameters<typeof client.senses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senses', '/senses', keyArgs] as const
}

export function getSensesQueryOptions(options?: Parameters<typeof client.senses.get>[0]) {
  return {
    queryKey: getSensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.senses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSenses<
  TData = Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.senses.get>>, { error: null }>['data'],
          ReturnType<typeof getSensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.senses.get({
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

export function getValuesQueryKey(options?: Parameters<typeof client.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['values', '/values', keyArgs] as const
}

export function getValuesQueryOptions(options?: Parameters<typeof client.values.get>[0]) {
  return {
    queryKey: getValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useValues<
  TData = Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.values.get>>, { error: null }>['data'],
          ReturnType<typeof getValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.values.get({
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
