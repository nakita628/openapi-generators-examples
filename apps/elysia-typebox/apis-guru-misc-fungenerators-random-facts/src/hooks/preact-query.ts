import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getFactKey() {
  return ['fact'] as const
}

export function getFactQueryKey(options?: Parameters<typeof client.fact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact', keyArgs] as const
}

export function getFactQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactQueryKey>
  >({
    queryKey: getFactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFact<
  TData = Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFact<
  TData = Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFactMutationKey() {
  return ['fact', '/fact', 'PUT'] as const
}

export function getPutFactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fact.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.fact.put>[0]
      options: Parameters<typeof client.fact.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fact.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFact<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fact.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.fact.put>[0]
          options: Parameters<typeof client.fact.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFactMutationKey() {
  return ['fact', '/fact', 'DELETE'] as const
}

export function getDeleteFactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fact.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.fact.delete>[0]
      options: Parameters<typeof client.fact.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fact.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFact<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fact.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.fact.delete>[0]
          options: Parameters<typeof client.fact.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFactCategoriesQueryKey(
  options?: Parameters<typeof client.fact.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/categories', keyArgs] as const
}

export function getFactCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactCategoriesQueryKey>
  >({
    queryKey: getFactCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactCategories<
  TData = Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactCategories<
  TData = Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactFodQueryKey(options?: Parameters<typeof client.fact.fod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/fod', keyArgs] as const
}

export function getFactFodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.fod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactFodQueryKey>
  >({
    queryKey: getFactFodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.fod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactFod<
  TData = Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactFodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactFodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactFod<
  TData = Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactFodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactFodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactFodCategoriesQueryKey() {
  return ['fact', '/fact/fod/categories'] as const
}

export function getFactFodCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.fod.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.fod.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactFodCategoriesQueryKey>
  >({
    queryKey: getFactFodCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.fod.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactFodCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactFodCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactFodCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactFodCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactFodCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactFodCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactNumbersQueryKey(options: Parameters<typeof client.fact.numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/numbers', keyArgs] as const
}

export function getFactNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.numbers.get>>['error'], null>,
>(options: Parameters<typeof client.fact.numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactNumbersQueryKey>
  >({
    queryKey: getFactNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fact.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFactNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fact.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFactNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactOnthisdayBornQueryKey(
  options?: Parameters<typeof client.fact.onthisday.born.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/born', keyArgs] as const
}

export function getFactOnthisdayBornQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.born.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.onthisday.born.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.onthisday.born.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactOnthisdayBornQueryKey>
  >({
    queryKey: getFactOnthisdayBornQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.onthisday.born.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactOnthisdayBorn<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.born.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayBornQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.born.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactOnthisdayBornQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactOnthisdayBorn<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.born.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayBornQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.born.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactOnthisdayBornQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactOnthisdayDiedQueryKey(
  options?: Parameters<typeof client.fact.onthisday.died.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/died', keyArgs] as const
}

export function getFactOnthisdayDiedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.died.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.onthisday.died.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.onthisday.died.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactOnthisdayDiedQueryKey>
  >({
    queryKey: getFactOnthisdayDiedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.onthisday.died.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactOnthisdayDied<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.died.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayDiedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.died.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactOnthisdayDiedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactOnthisdayDied<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.died.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayDiedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.died.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactOnthisdayDiedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactOnthisdayEventQueryKey(
  options?: Parameters<typeof client.fact.onthisday.event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/event', keyArgs] as const
}

export function getFactOnthisdayEventQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.event.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.onthisday.event.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.onthisday.event.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactOnthisdayEventQueryKey>
  >({
    queryKey: getFactOnthisdayEventQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.onthisday.event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactOnthisdayEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactOnthisdayEventQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactOnthisdayEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFactOnthisdayEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactOnthisdayEventQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactRandomQueryKey(options?: Parameters<typeof client.fact.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/random', keyArgs] as const
}

export function getFactRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.random.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactRandomQueryKey>
  >({
    queryKey: getFactRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactRandom<
  TData = Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactRandom<
  TData = Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFactSearchQueryKey(options?: Parameters<typeof client.fact.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/search', keyArgs] as const
}

export function getFactSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.search.get>>['error'], null>,
>(options?: Parameters<typeof client.fact.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFactSearchQueryKey>
  >({
    queryKey: getFactSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fact.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFactSearch<
  TData = Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFactSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFactSearch<
  TData = Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFactSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFactSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
