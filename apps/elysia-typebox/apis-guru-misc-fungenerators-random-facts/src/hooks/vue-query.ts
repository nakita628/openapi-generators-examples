import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getFactKey() {
  return ['fact'] as const
}

export function getFactQueryKey(options?: Parameters<typeof client.fact.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact', keyArgs] as const
}

export function getFactQueryOptions(options?: Parameters<typeof client.fact.get>[0]) {
  return {
    queryKey: getFactQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFact<
  TData = Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
          ReturnType<typeof getFactQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fact.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.fact.put>[0]
            options: Parameters<typeof client.fact.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fact.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.fact.delete>[0]
            options: Parameters<typeof client.fact.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getFactCategoriesQueryOptions(
  options?: Parameters<typeof client.fact.categories.get>[0],
) {
  return {
    queryKey: getFactCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFactCategories<
  TData = Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getFactCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.categories.get({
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

export function getFactFodQueryKey(options?: Parameters<typeof client.fact.fod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/fod', keyArgs] as const
}

export function getFactFodQueryOptions(options?: Parameters<typeof client.fact.fod.get>[0]) {
  return {
    queryKey: getFactFodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.fod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFactFod<
  TData = Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
          ReturnType<typeof getFactFodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactFodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.fod.get({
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

export function getFactFodCategoriesQueryKey() {
  return ['fact', '/fact/fod/categories'] as const
}

export function getFactFodCategoriesQueryOptions(
  options?: Parameters<typeof client.fact.fod.categories.get>[0],
) {
  return {
    queryKey: getFactFodCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.fod.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFactFodCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactFodCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.fod.categories.get({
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

export function getFactNumbersQueryKey(options: Parameters<typeof client.fact.numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/numbers', keyArgs] as const
}

export function getFactNumbersQueryOptions(options: Parameters<typeof client.fact.numbers.get>[0]) {
  return {
    queryKey: getFactNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFactNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.numbers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getFactNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fact.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.numbers.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFactOnthisdayBornQueryKey(
  options?: Parameters<typeof client.fact.onthisday.born.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/born', keyArgs] as const
}

export function getFactOnthisdayBornQueryOptions(
  options?: Parameters<typeof client.fact.onthisday.born.get>[0],
) {
  return {
    queryKey: getFactOnthisdayBornQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.onthisday.born.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFactOnthisdayBornQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.born.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactOnthisdayBornQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.onthisday.born.get({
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

export function getFactOnthisdayDiedQueryKey(
  options?: Parameters<typeof client.fact.onthisday.died.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/died', keyArgs] as const
}

export function getFactOnthisdayDiedQueryOptions(
  options?: Parameters<typeof client.fact.onthisday.died.get>[0],
) {
  return {
    queryKey: getFactOnthisdayDiedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.onthisday.died.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFactOnthisdayDiedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.died.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactOnthisdayDiedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.onthisday.died.get({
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

export function getFactOnthisdayEventQueryKey(
  options?: Parameters<typeof client.fact.onthisday.event.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/onthisday/event', keyArgs] as const
}

export function getFactOnthisdayEventQueryOptions(
  options?: Parameters<typeof client.fact.onthisday.event.get>[0],
) {
  return {
    queryKey: getFactOnthisdayEventQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.onthisday.event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFactOnthisdayEventQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactOnthisdayEventQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.onthisday.event.get({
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

export function getFactRandomQueryKey(options?: Parameters<typeof client.fact.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/random', keyArgs] as const
}

export function getFactRandomQueryOptions(options?: Parameters<typeof client.fact.random.get>[0]) {
  return {
    queryKey: getFactRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFactRandom<
  TData = Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
          ReturnType<typeof getFactRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.random.get({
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

export function getFactSearchQueryKey(options?: Parameters<typeof client.fact.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fact', '/fact/search', keyArgs] as const
}

export function getFactSearchQueryOptions(options?: Parameters<typeof client.fact.search.get>[0]) {
  return {
    queryKey: getFactSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fact.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFactSearch<
  TData = Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
          ReturnType<typeof getFactSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFactSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fact.search.get({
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
