import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getEntityKey() {
  return ['entity'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSuggestKey() {
  return ['suggest'] as const
}

export function getDataV1AvailabilityIndexQueryKey(
  options: Parameters<typeof client.data.v1.availability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/availability/', keyArgs] as const
}

export function getDataV1AvailabilityIndexQueryOptions(
  options: Parameters<typeof client.data.v1.availability.get>[0],
) {
  return {
    queryKey: getDataV1AvailabilityIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.v1.availability.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataV1AvailabilityIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.v1.availability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.availability.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.v1.availability.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.v1.availability.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataV1AvailabilityIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.availability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataV1AvailabilityIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.v1.availability.get({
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

export function getDataV1ConstraintVariableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.v1.constraint>[0]>,
  options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/constraint/{variable}', toValue(params), keyArgs] as const
}

export function getDataV1ConstraintVariableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.v1.constraint>[0]>,
  options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataV1ConstraintVariableQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.v1
        .constraint(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataV1ConstraintVariable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data.v1.constraint>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataV1ConstraintVariableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataV1ConstraintVariableQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.v1
          .constraint(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataV1MapNewQueryKey(options: Parameters<typeof client.data.v1.map.new.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/map/new', keyArgs] as const
}

export function getDataV1MapNewQueryOptions(
  options: Parameters<typeof client.data.v1.map.new.get>[0],
) {
  return {
    queryKey: getDataV1MapNewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.v1.map.new.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataV1MapNew<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.map.new.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
          ReturnType<typeof getDataV1MapNewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.map.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataV1MapNewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.v1.map.new.get({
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

export function getDataV1ValuesQueryKey(options: Parameters<typeof client.data.v1.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/values', keyArgs] as const
}

export function getDataV1ValuesQueryOptions(
  options: Parameters<typeof client.data.v1.values.get>[0],
) {
  return {
    queryKey: getDataV1ValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.v1.values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataV1Values<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
          ReturnType<typeof getDataV1ValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataV1ValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.v1.values.get({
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

export function getEntityV1QueryKey(options?: Parameters<typeof client.entity.v1.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entity', '/entity/v1', keyArgs] as const
}

export function getEntityV1QueryOptions(options?: Parameters<typeof client.entity.v1.get>[0]) {
  return {
    queryKey: getEntityV1QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entity.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntityV1<
  TData = Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entity.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
          ReturnType<typeof getEntityV1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entity.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntityV1QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entity.v1.get({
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

export function getEntityV1RelationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.entity.v1>[0]>,
  options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entity', '/entity/v1/{relation}', toValue(params), keyArgs] as const
}

export function getEntityV1RelationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.entity.v1>[0]>,
  options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getEntityV1RelationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entity
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEntityV1Relation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.entity.v1>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntityV1RelationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEntityV1RelationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entity
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchV1DatasetQueryKey(
  options?: Parameters<typeof client.search.v1.dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/dataset', keyArgs] as const
}

export function getSearchV1DatasetQueryOptions(
  options?: Parameters<typeof client.search.v1.dataset.get>[0],
) {
  return {
    queryKey: getSearchV1DatasetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.v1.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchV1Dataset<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.dataset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.v1.dataset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.v1.dataset.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchV1DatasetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchV1DatasetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.v1.dataset.get({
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

export function getSearchV1QuestionQueryKey(
  options: Parameters<typeof client.search.v1.question.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/question', keyArgs] as const
}

export function getSearchV1QuestionQueryOptions(
  options: Parameters<typeof client.search.v1.question.get>[0],
) {
  return {
    queryKey: getSearchV1QuestionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.v1.question.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchV1Question<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.question.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.question.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.v1.question.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.v1.question.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchV1QuestionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.v1.question.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchV1QuestionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.v1.question.get({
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

export function getSuggestV1TypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.suggest.v1>[0]>,
  options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggest', '/suggest/v1/{type}', toValue(params), keyArgs] as const
}

export function getSuggestV1TypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.suggest.v1>[0]>,
  options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getSuggestV1TypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.suggest
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSuggestV1Type<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.suggest.v1>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSuggestV1TypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSuggestV1TypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.suggest
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
