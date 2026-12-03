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

export function getApiKey() {
  return ['api'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getPostApiPizzaMutationKey() {
  return ['api', '/api/pizza', 'POST'] as const
}

export function getPostApiPizzaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pizza.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pizza.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pizza.post>[0]
      options?: Parameters<typeof client.api.pizza.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPizzaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pizza.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPizza<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pizza.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.pizza.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.pizza.post>[0]
          options?: Parameters<typeof client.api.pizza.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPizzaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPizzaIdQueryKey(params: Parameters<typeof client.api.pizza>[0]) {
  return ['api', '/api/pizza/{id}', params] as const
}

export function getApiPizzaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pizza>[0],
  options?: Parameters<ReturnType<typeof client.api.pizza>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPizzaIdQueryKey>
  >({
    queryKey: getApiPizzaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .pizza(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPizzaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pizza>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPizzaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pizza>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPizzaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPizzaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.pizza>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPizzaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pizza>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPizzaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIngredientsTypeQueryKey(
  params: Parameters<typeof client.api.ingredients>[0],
) {
  return ['api', '/api/ingredients/{type}', params] as const
}

export function getApiIngredientsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ingredients>[0],
  options?: Parameters<ReturnType<typeof client.api.ingredients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIngredientsTypeQueryKey>
  >({
    queryKey: getApiIngredientsTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ingredients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIngredientsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ingredients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIngredientsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ingredients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIngredientsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIngredientsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ingredients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIngredientsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ingredients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIngredientsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDoughsQueryKey() {
  return ['api', '/api/doughs'] as const
}

export function getApiDoughsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doughs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.doughs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDoughsQueryKey>
  >({
    queryKey: getApiDoughsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.doughs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDoughs<
  TData = Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doughs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDoughsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.doughs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDoughsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDoughs<
  TData = Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doughs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDoughsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.doughs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDoughsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiToolsQueryKey() {
  return ['api', '/api/tools'] as const
}

export function getApiToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tools.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiToolsQueryKey>
  >({
    queryKey: getApiToolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTools<
  TData = Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTools<
  TData = Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRatingsQueryKey() {
  return ['api', '/api/ratings'] as const
}

export function getApiRatingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.ratings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRatingsQueryKey>
  >({
    queryKey: getApiRatingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRatings<
  TData = Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRatings<
  TData = Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiRatingsMutationKey() {
  return ['api', '/api/ratings', 'POST'] as const
}

export function getPostApiRatingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.ratings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.ratings.post>[0]
      options?: Parameters<typeof client.api.ratings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRatingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ratings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.ratings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.ratings.post>[0]
          options?: Parameters<typeof client.api.ratings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRatingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiRatingsMutationKey() {
  return ['api', '/api/ratings', 'DELETE'] as const
}

export function getDeleteApiRatingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.ratings.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.ratings.delete>[0]
      options?: Parameters<typeof client.api.ratings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRatingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ratings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.ratings.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.ratings.delete>[0]
          options?: Parameters<typeof client.api.ratings.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiRatingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiRatingsIdQueryKey(params: Parameters<typeof client.api.ratings>[0]) {
  return ['api', '/api/ratings/{id}', params] as const
}

export function getApiRatingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: Parameters<ReturnType<typeof client.api.ratings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRatingsIdQueryKey>
  >({
    queryKey: getApiRatingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .ratings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRatingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRatingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ratings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRatingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRatingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRatingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ratings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRatingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiRatingsIdMutationKey() {
  return ['api', '/api/ratings/{id}', 'PUT'] as const
}

export function getPutApiRatingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ratings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ratings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ratings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.ratings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiRatingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ratings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiRatingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ratings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ratings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.ratings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiRatingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiRatingsIdMutationKey() {
  return ['api', '/api/ratings/{id}', 'DELETE'] as const
}

export function getDeleteApiRatingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ratings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ratings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.ratings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.ratings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiRatingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ratings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiRatingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ratings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.ratings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.ratings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiRatingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiRatingsIdMutationKey() {
  return ['api', '/api/ratings/{id}', 'PATCH'] as const
}

export function getPatchApiRatingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.ratings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.ratings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.ratings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.ratings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiRatingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.ratings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiRatingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ratings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.ratings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.ratings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.ratings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.ratings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiRatingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUsersMutationKey() {
  return ['api', '/api/users', 'POST'] as const
}

export function getPostApiUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.users.post>[0]
      options?: Parameters<typeof client.api.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.users.post>[0]
          options?: Parameters<typeof client.api.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUsersTokenLoginMutationKey() {
  return ['api', '/api/users/token/login', 'POST'] as const
}

export function getPostApiUsersTokenLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.token.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.token.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.users.token.login.post>[0]
      options?: Parameters<typeof client.api.users.token.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersTokenLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.token.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersTokenLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.token.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.users.token.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.users.token.login.post>[0]
          options?: Parameters<typeof client.api.users.token.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersTokenLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUsersTokenLogoutMutationKey() {
  return ['api', '/api/users/token/logout', 'POST'] as const
}

export function getPostApiUsersTokenLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.token.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.users.token.logout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.users.token.logout.post>[0]
      options?: Parameters<typeof client.api.users.token.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersTokenLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.token.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersTokenLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.token.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.users.token.logout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.users.token.logout.post>[0]
          options?: Parameters<typeof client.api.users.token.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersTokenLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAdminLoginMutationKey() {
  return ['api', '/api/admin/login', 'POST'] as const
}

export function getPostApiAdminLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.admin.login.post>[0]
      options: Parameters<typeof client.api.admin.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAdminLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.admin.login.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.admin.login.post>[0]
          options: Parameters<typeof client.api.admin.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAdminLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiCsrfTokenMutationKey() {
  return ['api', '/api/csrf-token', 'POST'] as const
}

export function getPostApiCsrfTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['csrf-token']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['csrf-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api)['csrf-token']['post']>[0]
      options?: Parameters<(typeof client.api)['csrf-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCsrfTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['csrf-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCsrfToken<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['csrf-token']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['csrf-token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api)['csrf-token']['post']>[0]
          options?: Parameters<(typeof client.api)['csrf-token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCsrfTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQuotesQueryKey() {
  return ['api', '/api/quotes'] as const
}

export function getApiQuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quotes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQuotesQueryKey>
  >({
    queryKey: getApiQuotesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiNamesQueryKey() {
  return ['api', '/api/names'] as const
}

export function getApiNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNamesQueryKey>
  >({
    queryKey: getApiNamesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAdjectivesQueryKey() {
  return ['api', '/api/adjectives'] as const
}

export function getApiAdjectivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.adjectives.get>>['error'], null>,
>(options?: Parameters<typeof client.api.adjectives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdjectivesQueryKey>
  >({
    queryKey: getApiAdjectivesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.adjectives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAdjectives<
  TData = Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.adjectives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdjectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.adjectives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAdjectivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAdjectives<
  TData = Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.adjectives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAdjectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.adjectives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAdjectivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiConfigQueryKey() {
  return ['api', '/api/config'] as const
}

export function getApiConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConfigQueryKey>
  >({
    queryKey: getApiConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConfig<
  TData = Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConfig<
  TData = Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadyQueryKey>
  >({
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(options?: Parameters<typeof client.healthz.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthzQueryKey>
  >({
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiStatusStatusQueryKey(params: Parameters<typeof client.api.status>[0]) {
  return ['api', '/api/status/{status}', params] as const
}

export function getApiStatusStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.status>[0],
  options?: Parameters<ReturnType<typeof client.api.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStatusStatusQueryKey>
  >({
    queryKey: getApiStatusStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiStatusStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiStatusStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiStatusStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiStatusStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBytesNQueryKey(params: Parameters<typeof client.api.bytes>[0]) {
  return ['api', '/api/bytes/{n}', params] as const
}

export function getApiBytesNQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.bytes>[0],
  options?: Parameters<ReturnType<typeof client.api.bytes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBytesNQueryKey>
  >({
    queryKey: getApiBytesNQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .bytes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.bytes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bytes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.bytes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBytesNQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bytes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiBytesNQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDelayDelayQueryKey(params: Parameters<typeof client.api.delay>[0]) {
  return ['api', '/api/delay/{delay}', params] as const
}

export function getApiDelayDelayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.delay>[0],
  options?: Parameters<ReturnType<typeof client.api.delay>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDelayDelayQueryKey>
  >({
    queryKey: getApiDelayDelayQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .delay(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDelayDelay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.delay>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDelayDelayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.delay>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDelayDelayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDelayDelay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.delay>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDelayDelayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.delay>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDelayDelayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGetQueryKey() {
  return ['api', '/api/get'] as const
}

export function getApiGetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGetQueryKey>
  >({
    queryKey: getApiGetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGet<
  TData = Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGet<
  TData = Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiDeleteMutationKey() {
  return ['api', '/api/delete', 'DELETE'] as const
}

export function getDeleteApiDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.delete.delete>[0]
      options?: Parameters<typeof client.api.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.delete.delete>[0]
          options?: Parameters<typeof client.api.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPostMutationKey() {
  return ['api', '/api/post', 'POST'] as const
}

export function getPostApiPostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.post.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.post.post>[0]
      options?: Parameters<typeof client.api.post.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.post.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPost<
  TError = Exclude<Awaited<ReturnType<typeof client.api.post.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.post.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.post.post>[0]
          options?: Parameters<typeof client.api.post.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiPutMutationKey() {
  return ['api', '/api/put', 'PUT'] as const
}

export function getPutApiPutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.put.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.put.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.put.put>[0]
      options?: Parameters<typeof client.api.put.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.put.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPut<
  TError = Exclude<Awaited<ReturnType<typeof client.api.put.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.put.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.put.put>[0]
          options?: Parameters<typeof client.api.put.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiPutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiPatchMutationKey() {
  return ['api', '/api/patch', 'PATCH'] as const
}

export function getPatchApiPatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.patch.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.patch.patch>[0]
      options?: Parameters<typeof client.api.patch.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patch.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patch.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.patch.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.patch.patch>[0]
          options?: Parameters<typeof client.api.patch.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiPatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCookiesQueryKey() {
  return ['api', '/api/cookies'] as const
}

export function getApiCookiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cookies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCookiesQueryKey>
  >({
    queryKey: getApiCookiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCookies<
  TData = Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCookies<
  TData = Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCookiesMutationKey() {
  return ['api', '/api/cookies', 'POST'] as const
}

export function getPostApiCookiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cookies.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.cookies.post>[0]
      options?: Parameters<typeof client.api.cookies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCookiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cookies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCookies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cookies.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.cookies.post>[0]
          options?: Parameters<typeof client.api.cookies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCookiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHeadersQueryKey() {
  return ['api', '/api/headers'] as const
}

export function getApiHeadersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.headers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.headers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHeadersQueryKey>
  >({
    queryKey: getApiHeadersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBasicAuthUsernamePasswordQueryKey(
  params: Parameters<(typeof client.api)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0],
) {
  return ['api', '/api/basic-auth/{username}/{password}', params, params2] as const
}

export function getApiBasicAuthUsernamePasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBasicAuthUsernamePasswordQueryKey>
  >({
    queryKey: getApiBasicAuthUsernamePasswordQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['basic-auth'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiBasicAuthUsernamePassword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBasicAuthUsernamePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiBasicAuthUsernamePasswordQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiBasicAuthUsernamePassword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['basic-auth']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBasicAuthUsernamePasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiBasicAuthUsernamePasswordQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiJsonQueryKey(options?: Parameters<typeof client.api.json.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/json', keyArgs] as const
}

export function getApiJsonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.json.get>>['error'], null>,
>(options?: Parameters<typeof client.api.json.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJsonQueryKey>
  >({
    queryKey: getApiJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.json.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJson<
  TData = Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.json.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.json.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJson<
  TData = Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.json.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.json.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiXmlQueryKey(options?: Parameters<typeof client.api.xml.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/xml', keyArgs] as const
}

export function getApiXmlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.xml.get>>['error'], null>,
>(options?: Parameters<typeof client.api.xml.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiXmlQueryKey>
  >({
    queryKey: getApiXmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.xml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiXml<
  TData = Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.xml.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.xml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiXml<
  TData = Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.xml.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.xml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
