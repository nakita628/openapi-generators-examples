import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createFact<
  TData = Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutFact<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fact.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.fact.put>[0]
            options: Parameters<typeof client.fact.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutFactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteFact<
  TError = Exclude<Awaited<ReturnType<typeof client.fact.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fact.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.fact.delete>[0]
            options: Parameters<typeof client.fact.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFactCategories<
  TData = Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactFod<
  TData = Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.fod.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactFodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactFodQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactFodCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.fod.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.fod.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFactFodCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.fod.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactFodCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.numbers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fact.numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFactNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactOnthisdayBorn<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.born.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.born.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFactOnthisdayBornQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.born.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactOnthisdayBornQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactOnthisdayDied<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.died.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.died.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFactOnthisdayDiedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.died.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactOnthisdayDiedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactOnthisdayEvent<
  TData = Extract<
    Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.onthisday.event.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.fact.onthisday.event.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFactOnthisdayEventQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.onthisday.event.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactOnthisdayEventQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactRandom<
  TData = Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFactSearch<
  TData = Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fact.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fact.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFactSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fact.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
