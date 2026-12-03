import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pizza.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.pizza.post>[0]
            options?: Parameters<typeof client.api.pizza.post>[1]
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

export function getApiPizzaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pizza>[0]>,
) {
  return ['api', '/api/pizza/{id}', toValue(params)] as const
}

export function getApiPizzaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pizza>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pizza>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPizzaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .pizza(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPizzaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pizza>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pizza>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPizzaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pizza>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPizzaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .pizza(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiIngredientsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ingredients>[0]>,
) {
  return ['api', '/api/ingredients/{type}', toValue(params)] as const
}

export function getApiIngredientsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ingredients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ingredients>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiIngredientsTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ingredients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ingredients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ingredients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiIngredientsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ingredients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiIngredientsTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ingredients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDoughsQueryKey() {
  return ['api', '/api/doughs'] as const
}

export function getApiDoughsQueryOptions(options?: Parameters<typeof client.api.doughs.get>[0]) {
  return {
    queryKey: getApiDoughsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.doughs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDoughs<
  TData = Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doughs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.doughs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDoughsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.doughs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDoughsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.doughs.get({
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

export function getApiToolsQueryKey() {
  return ['api', '/api/tools'] as const
}

export function getApiToolsQueryOptions(options?: Parameters<typeof client.api.tools.get>[0]) {
  return {
    queryKey: getApiToolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTools<
  TData = Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getApiToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiToolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tools.get({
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

export function getApiRatingsQueryKey() {
  return ['api', '/api/ratings'] as const
}

export function getApiRatingsQueryOptions(options?: Parameters<typeof client.api.ratings.get>[0]) {
  return {
    queryKey: getApiRatingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiRatings<
  TData = Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.ratings.get>>, { error: null }>['data'],
          ReturnType<typeof getApiRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiRatingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.ratings.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.ratings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.ratings.post>[0]
            options?: Parameters<typeof client.api.ratings.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.ratings.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.ratings.delete>[0]
            options?: Parameters<typeof client.api.ratings.delete>[1]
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

export function getApiRatingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
) {
  return ['api', '/api/ratings/{id}', toValue(params)] as const
}

export function getApiRatingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.ratings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRatingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .ratings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.ratings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRatingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.ratings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRatingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .ratings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>) {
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
      const { data, error } = await client.api.ratings(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>) {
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
      const { data, error } = await client.api.ratings(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>) {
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
      const { data, error } = await client.api.ratings(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.ratings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.users.post>[0]
            options?: Parameters<typeof client.api.users.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.admin.login.post>[0]
            options: Parameters<typeof client.api.admin.login.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiQuotesQueryOptions(options?: Parameters<typeof client.api.quotes.get>[0]) {
  return {
    queryKey: getApiQuotesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQuotesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.quotes.get({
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

export function getApiNamesQueryKey() {
  return ['api', '/api/names'] as const
}

export function getApiNamesQueryOptions(options?: Parameters<typeof client.api.names.get>[0]) {
  return {
    queryKey: getApiNamesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.names.get>>, { error: null }>['data'],
          ReturnType<typeof getApiNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNamesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.names.get({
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

export function getApiAdjectivesQueryKey() {
  return ['api', '/api/adjectives'] as const
}

export function getApiAdjectivesQueryOptions(
  options?: Parameters<typeof client.api.adjectives.get>[0],
) {
  return {
    queryKey: getApiAdjectivesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.adjectives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAdjectives<
  TData = Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.adjectives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.adjectives.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAdjectivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.adjectives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAdjectivesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.adjectives.get({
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

export function getApiConfigQueryKey() {
  return ['api', '/api/config'] as const
}

export function getApiConfigQueryOptions(options?: Parameters<typeof client.api.config.get>[0]) {
  return {
    queryKey: getApiConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiConfig<
  TData = Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.config.get>>, { error: null }>['data'],
          ReturnType<typeof getApiConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.config.get({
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

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions(options?: Parameters<typeof client.ready.get>[0]) {
  return {
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ready.get({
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

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions(options?: Parameters<typeof client.healthz.get>[0]) {
  return {
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthzQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthzQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.healthz.get({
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions(options?: Parameters<typeof client.metrics.get>[0]) {
  return {
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.get({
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

export function getApiStatusStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.status>[0]>,
) {
  return ['api', '/api/status/{status}', toValue(params)] as const
}

export function getApiStatusStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.status>[0]>,
  options?: Parameters<ReturnType<typeof client.api.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiStatusStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStatusStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStatusStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStatusStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiBytesNQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bytes>[0]>,
) {
  return ['api', '/api/bytes/{n}', toValue(params)] as const
}

export function getApiBytesNQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bytes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.bytes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBytesNQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .bytes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBytesN<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.bytes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.bytes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBytesNQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.bytes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBytesNQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .bytes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDelayDelayQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.delay>[0]>,
) {
  return ['api', '/api/delay/{delay}', toValue(params)] as const
}

export function getApiDelayDelayQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.delay>[0]>,
  options?: Parameters<ReturnType<typeof client.api.delay>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDelayDelayQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .delay(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDelayDelay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.delay>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.delay>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDelayDelayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.delay>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDelayDelayQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .delay(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiGetQueryKey() {
  return ['api', '/api/get'] as const
}

export function getApiGetQueryOptions(options?: Parameters<typeof client.api.get.get>[0]) {
  return {
    queryKey: getApiGetQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGet<
  TData = Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.get.get>>, { error: null }>['data'],
          ReturnType<typeof getApiGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGetQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.get.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.delete.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.delete.delete>[0]
            options?: Parameters<typeof client.api.delete.delete>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.post.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.post.post>[0]
            options?: Parameters<typeof client.api.post.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.put.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.put.put>[0]
            options?: Parameters<typeof client.api.put.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.patch.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.patch.patch>[0]
            options?: Parameters<typeof client.api.patch.patch>[1]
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

export function getApiCookiesQueryOptions(options?: Parameters<typeof client.api.cookies.get>[0]) {
  return {
    queryKey: getApiCookiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCookies<
  TData = Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.cookies.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCookiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCookiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.cookies.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.cookies.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.cookies.post>[0]
            options?: Parameters<typeof client.api.cookies.post>[1]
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

export function getApiHeadersQueryOptions(options?: Parameters<typeof client.api.headers.get>[0]) {
  return {
    queryKey: getApiHeadersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.headers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiHeadersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHeadersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.headers.get({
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

export function getApiBasicAuthUsernamePasswordQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['basic-auth']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0]>,
) {
  return [
    'api',
    '/api/basic-auth/{username}/{password}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiBasicAuthUsernamePasswordQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['basic-auth']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBasicAuthUsernamePasswordQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['basic-auth'](toValue(params))(toValue(params2)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['basic-auth']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.api)['basic-auth']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['basic-auth']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBasicAuthUsernamePasswordQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiBasicAuthUsernamePasswordQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['basic-auth'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJsonQueryKey(options?: Parameters<typeof client.api.json.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/json', keyArgs] as const
}

export function getApiJsonQueryOptions(options?: Parameters<typeof client.api.json.get>[0]) {
  return {
    queryKey: getApiJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.json.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiJson<
  TData = Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.json.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.json.get>>, { error: null }>['data'],
          ReturnType<typeof getApiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.json.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.json.get({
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

export function getApiXmlQueryKey(options?: Parameters<typeof client.api.xml.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/xml', keyArgs] as const
}

export function getApiXmlQueryOptions(options?: Parameters<typeof client.api.xml.get>[0]) {
  return {
    queryKey: getApiXmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.xml.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiXml<
  TData = Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.xml.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.xml.get>>, { error: null }>['data'],
          ReturnType<typeof getApiXmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.xml.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiXmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.xml.get({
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
