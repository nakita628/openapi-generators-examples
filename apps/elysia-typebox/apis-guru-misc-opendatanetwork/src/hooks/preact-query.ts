import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getDataV1AvailabilityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.v1.availability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.availability.get>>['error'], null>,
>(options: Parameters<typeof client.data.v1.availability.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.v1.availability.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataV1AvailabilityIndexQueryKey>
  >({
    queryKey: getDataV1AvailabilityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.v1.availability.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.v1.availability.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1AvailabilityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.availability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataV1AvailabilityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataV1AvailabilityIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.v1.availability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.availability.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.v1.availability.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1AvailabilityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.availability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataV1AvailabilityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataV1ConstraintVariableQueryKey(
  params: Parameters<typeof client.data.v1.constraint>[0],
  options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/constraint/{variable}', params, keyArgs] as const
}

export function getDataV1ConstraintVariableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.v1.constraint>[0],
  options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataV1ConstraintVariableQueryKey>
  >({
    queryKey: getDataV1ConstraintVariableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.v1
        .constraint(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.data.v1.constraint>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1ConstraintVariableQueryKey>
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
      ...getDataV1ConstraintVariableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataV1ConstraintVariable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.v1.constraint>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.v1.constraint>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1ConstraintVariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.v1.constraint>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataV1ConstraintVariableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataV1MapNewQueryKey(options: Parameters<typeof client.data.v1.map.new.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/map/new', keyArgs] as const
}

export function getDataV1MapNewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.map.new.get>>['error'], null>,
>(options: Parameters<typeof client.data.v1.map.new.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataV1MapNewQueryKey>
  >({
    queryKey: getDataV1MapNewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.v1.map.new.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataV1MapNew<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.map.new.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1MapNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.map.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataV1MapNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataV1MapNew<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.map.new.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.v1.map.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1MapNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.map.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataV1MapNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataV1ValuesQueryKey(options: Parameters<typeof client.data.v1.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/v1/values', keyArgs] as const
}

export function getDataV1ValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.values.get>>['error'], null>,
>(options: Parameters<typeof client.data.v1.values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataV1ValuesQueryKey>
  >({
    queryKey: getDataV1ValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.v1.values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataV1Values<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1ValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataV1ValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataV1Values<
  TData = Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.v1.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.v1.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataV1ValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.v1.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataV1ValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEntityV1QueryKey(options?: Parameters<typeof client.entity.v1.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entity', '/entity/v1', keyArgs] as const
}

export function getEntityV1QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entity.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.entity.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntityV1QueryKey>
  >({
    queryKey: getEntityV1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entity.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEntityV1<
  TData = Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entity.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntityV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entity.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEntityV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEntityV1<
  TData = Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entity.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entity.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntityV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entity.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEntityV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEntityV1RelationQueryKey(
  params: Parameters<typeof client.entity.v1>[0],
  options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entity', '/entity/v1/{relation}', params, keyArgs] as const
}

export function getEntityV1RelationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entity.v1>[0],
  options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEntityV1RelationQueryKey>
  >({
    queryKey: getEntityV1RelationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entity
        .v1(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEntityV1Relation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entity.v1>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntityV1RelationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEntityV1RelationQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEntityV1Relation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.entity.v1>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.entity.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEntityV1RelationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.entity.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEntityV1RelationQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchV1DatasetQueryKey(
  options?: Parameters<typeof client.search.v1.dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/dataset', keyArgs] as const
}

export function getSearchV1DatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.dataset.get>>['error'], null>,
>(options?: Parameters<typeof client.search.v1.dataset.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.v1.dataset.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchV1DatasetQueryKey>
  >({
    queryKey: getSearchV1DatasetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.v1.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.v1.dataset.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchV1DatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchV1DatasetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchV1Dataset<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.dataset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.dataset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.v1.dataset.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchV1DatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchV1DatasetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchV1QuestionQueryKey(
  options: Parameters<typeof client.search.v1.question.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/question', keyArgs] as const
}

export function getSearchV1QuestionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.question.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.question.get>>['error'], null>,
>(options: Parameters<typeof client.search.v1.question.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.v1.question.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchV1QuestionQueryKey>
  >({
    queryKey: getSearchV1QuestionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.v1.question.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.v1.question.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchV1QuestionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.v1.question.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchV1QuestionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchV1Question<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.question.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.question.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.v1.question.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchV1QuestionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.v1.question.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchV1QuestionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuggestV1TypeQueryKey(
  params: Parameters<typeof client.suggest.v1>[0],
  options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggest', '/suggest/v1/{type}', params, keyArgs] as const
}

export function getSuggestV1TypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suggest.v1>[0],
  options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestV1TypeQueryKey>
  >({
    queryKey: getSuggestV1TypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggest
        .v1(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuggestV1Type<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suggest.v1>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestV1TypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestV1TypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggestV1Type<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.suggest.v1>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suggest.v1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestV1TypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.suggest.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestV1TypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
