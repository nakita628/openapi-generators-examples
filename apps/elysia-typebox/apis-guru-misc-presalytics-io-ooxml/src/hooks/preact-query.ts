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

export function getChartsKey() {
  return ['Charts'] as const
}

export function getConnectionShapesKey() {
  return ['ConnectionShapes'] as const
}

export function getDocumentsKey() {
  return ['Documents'] as const
}

export function getGroupsKey() {
  return ['Groups'] as const
}

export function getImagesKey() {
  return ['Images'] as const
}

export function getShapeTreesKey() {
  return ['ShapeTrees'] as const
}

export function getShapesKey() {
  return ['Shapes'] as const
}

export function getSharedKey() {
  return ['Shared'] as const
}

export function getSlidesKey() {
  return ['Slides'] as const
}

export function getSmartArtsKey() {
  return ['SmartArts'] as const
}

export function getTablesKey() {
  return ['Tables'] as const
}

export function getThemesKey() {
  return ['Themes'] as const
}

export function getChartsAxesIdQueryKey(params: Parameters<typeof client.Charts.Axes>[0]) {
  return ['Charts', '/Charts/Axes/{id}', params] as const
}

export function getChartsAxesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Axes>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsAxesIdQueryKey>
  >({
    queryKey: getChartsAxesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.Axes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsAxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Axes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsAxesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsAxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Axes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsAxesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsAxisDataTypesQueryKey() {
  return ['Charts', '/Charts/AxisDataTypes'] as const
}

export function getChartsAxisDataTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartsAxisDataTypesQueryKey>
  >({
    queryKey: getChartsAxisDataTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.AxisDataTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsAxisDataTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsAxisDataTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsAxisDataTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsAxisDataTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsAxisDataTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
) {
  return ['Charts', '/Charts/AxisDataTypes/TypeId/{type_id}', params] as const
}

export function getChartsAxisDataTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsAxisDataTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getChartsAxisDataTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.AxisDataTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsAxisDataTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsAxisDataTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsAxisDataTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsAxisDataTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsAxisDataTypesIdQueryKey(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
) {
  return ['Charts', '/Charts/AxisDataTypes/{id}', params] as const
}

export function getChartsAxisDataTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsAxisDataTypesIdQueryKey>
  >({
    queryKey: getChartsAxisDataTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.AxisDataTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsAxisDataTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsAxisDataTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsAxisDataTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsAxisDataTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsAxisDataTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsChartDataIdQueryKey(
  params: Parameters<typeof client.Charts.ChartData>[0],
) {
  return ['Charts', '/Charts/ChartData/{id}', params] as const
}

export function getChartsChartDataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartData>[0],
  options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsChartDataIdQueryKey>
  >({
    queryKey: getChartsChartDataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.ChartData(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsChartDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartData>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChartDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsChartDataIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsChartDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartData>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChartDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsChartDataIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsChartUpdateIdQueryKey(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
) {
  return ['Charts', '/Charts/ChartUpdate/{id}', params] as const
}

export function getChartsChartUpdateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsChartUpdateIdQueryKey>
  >({
    queryKey: getChartsChartUpdateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.ChartUpdate(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsChartUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChartUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsChartUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsChartUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChartUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsChartUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChartsChartUpdateIdMutationKey() {
  return ['Charts', '/Charts/ChartUpdate/{id}', 'PUT'] as const
}

export function getPutChartsChartUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Charts.ChartUpdate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChartsChartUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Charts.ChartUpdate(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChartsChartUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChartsChartUpdateIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartsChildObjectsIdQueryKey(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
) {
  return ['Charts', '/Charts/ChildObjects/{id}', params] as const
}

export function getChartsChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsChildObjectsIdQueryKey>
  >({
    queryKey: getChartsChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsColumnCollectionsIdQueryKey(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
) {
  return ['Charts', '/Charts/ColumnCollections/{id}', params] as const
}

export function getChartsColumnCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsColumnCollectionsIdQueryKey>
  >({
    queryKey: getChartsColumnCollectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.ColumnCollections(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsColumnCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsColumnCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsColumnCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsColumnCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsColumnCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsColumnCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsColumnsIdQueryKey(params: Parameters<typeof client.Charts.Columns>[0]) {
  return ['Charts', '/Charts/Columns/{id}', params] as const
}

export function getChartsColumnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Columns>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsColumnsIdQueryKey>
  >({
    queryKey: getChartsColumnsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.Columns(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Columns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsColumnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsColumnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Columns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsColumnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsColumnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsDataPointsIdQueryKey(
  params: Parameters<typeof client.Charts.DataPoints>[0],
) {
  return ['Charts', '/Charts/DataPoints/{id}', params] as const
}

export function getChartsDataPointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.DataPoints>[0],
  options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsDataPointsIdQueryKey>
  >({
    queryKey: getChartsDataPointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.DataPoints(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsDataPointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.DataPoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsDataPointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsDataPointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsDataPointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.DataPoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsDataPointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsDataPointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsDetailsIdQueryKey(params: Parameters<typeof client.Charts.Details>[0]) {
  return ['Charts', '/Charts/Details/{id}', params] as const
}

export function getChartsDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Details>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsDetailsIdQueryKey>
  >({
    queryKey: getChartsDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getChartsOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getChartsOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChartsOpenOfficeXmlIdMutationKey() {
  return ['Charts', '/Charts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutChartsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Charts.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChartsOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Charts.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChartsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChartsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartsPlotTypeQueryKey() {
  return ['Charts', '/Charts/PlotType'] as const
}

export function getChartsPlotTypeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(options?: Parameters<typeof client.Charts.PlotType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartsPlotTypeQueryKey>
  >({
    queryKey: getChartsPlotTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.PlotType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsPlotType<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.PlotType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsPlotTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsPlotType<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.PlotType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsPlotTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsPlotTypeTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
) {
  return ['Charts', '/Charts/PlotType/TypeId/{type_id}', params] as const
}

export function getChartsPlotTypeTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsPlotTypeTypeIdTypeIdQueryKey>
  >({
    queryKey: getChartsPlotTypeTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.PlotType.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsPlotTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsPlotTypeTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsPlotTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsPlotTypeTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsPlotTypeIdQueryKey(params: Parameters<typeof client.Charts.PlotType>[0]) {
  return ['Charts', '/Charts/PlotType/{id}', params] as const
}

export function getChartsPlotTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType>[0],
  options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsPlotTypeIdQueryKey>
  >({
    queryKey: getChartsPlotTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.PlotType(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsPlotTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsPlotTypeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsPlotTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsPlotTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsPlotTypeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsRowColQueryKey() {
  return ['Charts', '/Charts/RowCol'] as const
}

export function getChartsRowColQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(options?: Parameters<typeof client.Charts.RowCol.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowColQueryKey>
  >({
    queryKey: getChartsRowColQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowCol.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowCol<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowCol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsRowColQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsRowCol<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowCol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsRowColQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsRowColTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
) {
  return ['Charts', '/Charts/RowCol/TypeId/{type_id}', params] as const
}

export function getChartsRowColTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowColTypeIdTypeIdQueryKey>
  >({
    queryKey: getChartsRowColTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowCol.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowColTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsRowColTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsRowColTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsRowColTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsRowColIdQueryKey(params: Parameters<typeof client.Charts.RowCol>[0]) {
  return ['Charts', '/Charts/RowCol/{id}', params] as const
}

export function getChartsRowColIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol>[0],
  options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowColIdQueryKey>
  >({
    queryKey: getChartsRowColIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowCol(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowColId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsRowColIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsRowColId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowColIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsRowColIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsRowCollectionsIdQueryKey(
  params: Parameters<typeof client.Charts.RowCollections>[0],
) {
  return ['Charts', '/Charts/RowCollections/{id}', params] as const
}

export function getChartsRowCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCollections>[0],
  options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowCollectionsIdQueryKey>
  >({
    queryKey: getChartsRowCollectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowCollections(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCollections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsRowCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsRowCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCollections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsRowCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsRowNameFormatTypesQueryKey() {
  return ['Charts', '/Charts/RowNameFormatTypes'] as const
}

export function getChartsRowNameFormatTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowNameFormatTypesQueryKey>
  >({
    queryKey: getChartsRowNameFormatTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowNameFormatTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowNameFormatTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsRowNameFormatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsRowNameFormatTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsRowNameFormatTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsRowNameFormatTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
) {
  return ['Charts', '/Charts/RowNameFormatTypes/TypeId/{type_id}', params] as const
}

export function getChartsRowNameFormatTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowNameFormatTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getChartsRowNameFormatTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowNameFormatTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowNameFormatTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsRowNameFormatTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsRowNameFormatTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsRowNameFormatTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsRowNameFormatTypesIdQueryKey(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
) {
  return ['Charts', '/Charts/RowNameFormatTypes/{id}', params] as const
}

export function getChartsRowNameFormatTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowNameFormatTypesIdQueryKey>
  >({
    queryKey: getChartsRowNameFormatTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.RowNameFormatTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowNameFormatTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChartsRowNameFormatTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChartsRowNameFormatTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowNameFormatTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChartsRowNameFormatTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChartsRowsIdQueryKey(params: Parameters<typeof client.Charts.Rows>[0]) {
  return ['Charts', '/Charts/Rows/{id}', params] as const
}

export function getChartsRowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Rows>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsRowsIdQueryKey>
  >({
    queryKey: getChartsRowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.Rows(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Rows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsRowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Rows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsRowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsRowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsSvgIdQueryKey(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/Svg/{id}', params, keyArgs] as const
}

export function getChartsSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChartsSvgIdQueryKey>
  >({
    queryKey: getChartsSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Charts.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChartsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChartsIdQueryKey(params: Parameters<typeof client.Charts>[0]) {
  return ['Charts', '/Charts/{id}', params] as const
}

export function getChartsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts>[0],
  options?: Parameters<ReturnType<typeof client.Charts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartsIdQueryKey>
  >({
    queryKey: getChartsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Charts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChartsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChartsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChartsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectionShapesChildObjectsIdQueryKey(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
) {
  return ['ConnectionShapes', '/ConnectionShapes/ChildObjects/{id}', params] as const
}

export function getConnectionShapesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionShapesChildObjectsIdQueryKey>
  >({
    queryKey: getConnectionShapesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ConnectionShapes.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionShapesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionShapesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionShapesDetailsIdQueryKey(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
) {
  return ['ConnectionShapes', '/ConnectionShapes/Details/{id}', params] as const
}

export function getConnectionShapesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionShapesDetailsIdQueryKey>
  >({
    queryKey: getConnectionShapesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ConnectionShapes.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionShapesDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionShapesDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionShapesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ConnectionShapes', '/ConnectionShapes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getConnectionShapesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionShapesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getConnectionShapesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ConnectionShapes.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectionShapesOpenOfficeXmlIdMutationKey() {
  return ['ConnectionShapes', '/ConnectionShapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutConnectionShapesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionShapesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConnectionShapes.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionShapesOpenOfficeXmlIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionShapesSvgIdQueryKey(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ConnectionShapes', '/ConnectionShapes/Svg/{id}', params, keyArgs] as const
}

export function getConnectionShapesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionShapesSvgIdQueryKey>
  >({
    queryKey: getConnectionShapesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ConnectionShapes.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionShapesSvgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionShapesSvgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionShapesIdQueryKey(
  params: Parameters<typeof client.ConnectionShapes>[0],
) {
  return ['ConnectionShapes', '/ConnectionShapes/{id}', params] as const
}

export function getConnectionShapesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionShapesIdQueryKey>
  >({
    queryKey: getConnectionShapesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ConnectionShapes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionShapesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectionShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionShapesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionShapesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocumentsMutationKey() {
  return ['Documents', '/Documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Documents.post>[0]
      options?: Parameters<typeof client.Documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Documents.post>[0]
          options?: Parameters<typeof client.Documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsChildObjectsIdQueryKey(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
) {
  return ['Documents', '/Documents/ChildObjects/{id}', params] as const
}

export function getDocumentsChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsChildObjectsIdQueryKey>
  >({
    queryKey: getDocumentsChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Documents.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDocumentsCloneIdMutationKey() {
  return ['Documents', '/Documents/Clone/{id}', 'POST'] as const
}

export function getPostDocumentsCloneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Documents.Clone>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsCloneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Documents.Clone(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsCloneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Documents.Clone>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsCloneIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsDocumentTypeQueryKey() {
  return ['Documents', '/Documents/DocumentType'] as const
}

export function getDocumentsDocumentTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(options?: Parameters<typeof client.Documents.DocumentType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentTypeQueryKey>
  >({
    queryKey: getDocumentsDocumentTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Documents.DocumentType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentType<
  TData = Extract<
    Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Documents.DocumentType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsDocumentTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentType<
  TData = Extract<
    Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Documents.DocumentType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsDocumentTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsDocumentTypeTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
) {
  return ['Documents', '/Documents/DocumentType/TypeId/{type_id}', params] as const
}

export function getDocumentsDocumentTypeTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentTypeTypeIdTypeIdQueryKey>
  >({
    queryKey: getDocumentsDocumentTypeTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Documents.DocumentType.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentTypeTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentTypeTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentTypeIdQueryKey(
  params: Parameters<typeof client.Documents.DocumentType>[0],
) {
  return ['Documents', '/Documents/DocumentType/{id}', params] as const
}

export function getDocumentsDocumentTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType>[0],
  options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentTypeIdQueryKey>
  >({
    queryKey: getDocumentsDocumentTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Documents.DocumentType(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDownloadIdQueryKey(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Documents', '/Documents/Download/{id}', params, keyArgs] as const
}

export function getDocumentsDownloadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDownloadIdQueryKey>
  >({
    queryKey: getDocumentsDownloadIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Documents.Download(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDownloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDownloadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDownloadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDownloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDownloadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDownloadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsIdQueryKey(params: Parameters<typeof client.Documents>[0]) {
  return ['Documents', '/Documents/{id}', params] as const
}

export function getDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: Parameters<ReturnType<typeof client.Documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdQueryKey>
  >({
    queryKey: getDocumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDocumentsIdMutationKey() {
  return ['Documents', '/Documents/{id}', 'DELETE'] as const
}

export function getDeleteDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Documents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Documents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsChildObjectsIdQueryKey(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
) {
  return ['Groups', '/Groups/ChildObjects/{id}', params] as const
}

export function getGroupsChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsChildObjectsIdQueryKey>
  >({
    queryKey: getGroupsChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Groups.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupsDetailsIdQueryKey(params: Parameters<typeof client.Groups.Details>[0]) {
  return ['Groups', '/Groups/Details/{id}', params] as const
}

export function getGroupsDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.Details>[0],
  options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsDetailsIdQueryKey>
  >({
    queryKey: getGroupsDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Groups.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getGroupsOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getGroupsOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Groups.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsOpenOfficeXmlIdMutationKey() {
  return ['Groups', '/Groups/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutGroupsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Groups.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Groups.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsSvgIdQueryKey(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/Svg/{id}', params, keyArgs] as const
}

export function getGroupsSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsSvgIdQueryKey>
  >({
    queryKey: getGroupsSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Groups.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsIdQueryKey(params: Parameters<typeof client.Groups>[0]) {
  return ['Groups', '/Groups/{id}', params] as const
}

export function getGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups>[0],
  options?: Parameters<ReturnType<typeof client.Groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdQueryKey>
  >({
    queryKey: getGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImagesChildObjectsIdQueryKey(
  params: Parameters<typeof client.Images.ChildObjects>[0],
) {
  return ['Images', '/Images/ChildObjects/{id}', params] as const
}

export function getImagesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesChildObjectsIdQueryKey>
  >({
    queryKey: getImagesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImagesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getImagesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseImagesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getImagesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getImagesDetailsIdQueryKey(params: Parameters<typeof client.Images.Details>[0]) {
  return ['Images', '/Images/Details/{id}', params] as const
}

export function getImagesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Details>[0],
  options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesDetailsIdQueryKey>
  >({
    queryKey: getImagesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImagesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutImagesGetImageIdMutationKey() {
  return ['Images', '/Images/GetImage/{Id}', 'PUT'] as const
}

export function getPutImagesGetImageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Images.GetImage>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImagesGetImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Images.GetImage(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImagesGetImageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Images.GetImage>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImagesGetImageIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getImagesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getImagesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImagesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getImagesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseImagesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getImagesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutImagesOpenOfficeXmlIdMutationKey() {
  return ['Images', '/Images/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutImagesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Images.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImagesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Images.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImagesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImagesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesSvgIdQueryKey(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Svg/{id}', params, keyArgs] as const
}

export function getImagesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImagesSvgIdQueryKey>
  >({
    queryKey: getImagesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Images.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImagesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImagesIdQueryKey(params: Parameters<typeof client.Images>[0]) {
  return ['Images', '/Images/{id}', params] as const
}

export function getImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images>[0],
  options?: Parameters<ReturnType<typeof client.Images>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesIdQueryKey>
  >({
    queryKey: getImagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShapeTreesChildObjectsIdQueryKey(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
) {
  return ['ShapeTrees', '/ShapeTrees/ChildObjects/{id}', params] as const
}

export function getShapeTreesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapeTreesChildObjectsIdQueryKey>
  >({
    queryKey: getShapeTreesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ShapeTrees.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapeTreesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShapeTreesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShapeTreesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShapeTreesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShapeTreesDetailsIdQueryKey(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
) {
  return ['ShapeTrees', '/ShapeTrees/Details/{id}', params] as const
}

export function getShapeTreesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapeTreesDetailsIdQueryKey>
  >({
    queryKey: getShapeTreesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ShapeTrees.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapeTreesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShapeTreesDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShapeTreesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShapeTreesDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShapeTreesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getShapeTreesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapeTreesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getShapeTreesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ShapeTrees.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapeTreesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShapeTreesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShapeTreesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShapeTreesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShapeTreesOpenOfficeXmlIdMutationKey() {
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutShapeTreesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShapeTreesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ShapeTrees.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShapeTreesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShapeTreesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShapeTreesSvgIdQueryKey(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/Svg/{id}', params, keyArgs] as const
}

export function getShapeTreesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapeTreesSvgIdQueryKey>
  >({
    queryKey: getShapeTreesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ShapeTrees.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapeTreesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShapeTreesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShapeTreesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShapeTreesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShapeTreesIdQueryKey(params: Parameters<typeof client.ShapeTrees>[0]) {
  return ['ShapeTrees', '/ShapeTrees/{id}', params] as const
}

export function getShapeTreesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ShapeTrees>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapeTreesIdQueryKey>
  >({
    queryKey: getShapeTreesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ShapeTrees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShapeTreesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ShapeTrees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShapeTreesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShapeTreesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ShapeTrees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapeTreesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShapeTreesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShapesChildObjectsIdQueryKey(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
) {
  return ['Shapes', '/Shapes/ChildObjects/{id}', params] as const
}

export function getShapesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapesChildObjectsIdQueryKey>
  >({
    queryKey: getShapesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shapes.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShapesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShapesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShapesDetailsIdQueryKey(params: Parameters<typeof client.Shapes.Details>[0]) {
  return ['Shapes', '/Shapes/Details/{id}', params] as const
}

export function getShapesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.Details>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapesDetailsIdQueryKey>
  >({
    queryKey: getShapesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shapes.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShapesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShapesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShapesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getShapesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getShapesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shapes.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutShapesOpenOfficeXmlIdMutationKey() {
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutShapesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Shapes.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShapesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Shapes.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShapesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShapesSvgIdQueryKey(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/Svg/{id}', params, keyArgs] as const
}

export function getShapesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShapesSvgIdQueryKey>
  >({
    queryKey: getShapesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shapes.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShapesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShapesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShapesIdQueryKey(params: Parameters<typeof client.Shapes>[0]) {
  return ['Shapes', '/Shapes/{id}', params] as const
}

export function getShapesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes>[0],
  options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShapesIdQueryKey>
  >({
    queryKey: getShapesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Shapes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShapesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShapesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShapesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedColorTransformationAttributesIdQueryKey(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
) {
  return ['Shared', '/Shared/ColorTransformationAttributes/{id}', params] as const
}

export function getSharedColorTransformationAttributesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedColorTransformationAttributesIdQueryKey>
  >({
    queryKey: getSharedColorTransformationAttributesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ColorTransformationAttributes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedColorTransformationAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTransformationAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedColorTransformationAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedColorTransformationAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTransformationAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedColorTransformationAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedColorTransformationsIdQueryKey(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
) {
  return ['Shared', '/Shared/ColorTransformations/{id}', params] as const
}

export function getSharedColorTransformationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedColorTransformationsIdQueryKey>
  >({
    queryKey: getSharedColorTransformationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ColorTransformations(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedColorTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTransformationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedColorTransformationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedColorTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTransformationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedColorTransformationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedColorTypesQueryKey() {
  return ['Shared', '/Shared/ColorTypes'] as const
}

export function getSharedColorTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.ColorTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedColorTypesQueryKey>
  >({
    queryKey: getSharedColorTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ColorTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedColorTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedColorTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedColorTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedColorTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedColorTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/ColorTypes/TypeId/{type_id}', params] as const
}

export function getSharedColorTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedColorTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedColorTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ColorTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedColorTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedColorTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedColorTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedColorTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedColorTypesIdQueryKey(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
) {
  return ['Shared', '/Shared/ColorTypes/{id}', params] as const
}

export function getSharedColorTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedColorTypesIdQueryKey>
  >({
    queryKey: getSharedColorTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ColorTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedColorTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedColorTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedColorTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedColorTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedColorTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedDashTypesQueryKey() {
  return ['Shared', '/Shared/DashTypes'] as const
}

export function getSharedDashTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.DashTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedDashTypesQueryKey>
  >({
    queryKey: getSharedDashTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.DashTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedDashTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.DashTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedDashTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedDashTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.DashTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedDashTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedDashTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/DashTypes/TypeId/{type_id}', params] as const
}

export function getSharedDashTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedDashTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedDashTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.DashTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedDashTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedDashTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedDashTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedDashTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedDashTypesIdQueryKey(
  params: Parameters<typeof client.Shared.DashTypes>[0],
) {
  return ['Shared', '/Shared/DashTypes/{id}', params] as const
}

export function getSharedDashTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedDashTypesIdQueryKey>
  >({
    queryKey: getSharedDashTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.DashTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedDashTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedDashTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedDashTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedDashTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedDashTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedEffectAttributesIdQueryKey(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
) {
  return ['Shared', '/Shared/EffectAttributes/{id}', params] as const
}

export function getSharedEffectAttributesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedEffectAttributesIdQueryKey>
  >({
    queryKey: getSharedEffectAttributesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.EffectAttributes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedEffectAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedEffectAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedEffectAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedEffectAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedEffectTypesQueryKey() {
  return ['Shared', '/Shared/EffectTypes'] as const
}

export function getSharedEffectTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.EffectTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedEffectTypesQueryKey>
  >({
    queryKey: getSharedEffectTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.EffectTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedEffectTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedEffectTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedEffectTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedEffectTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedEffectTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/EffectTypes/TypeId/{type_id}', params] as const
}

export function getSharedEffectTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedEffectTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedEffectTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.EffectTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedEffectTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedEffectTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedEffectTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedEffectTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedEffectTypesIdQueryKey(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
) {
  return ['Shared', '/Shared/EffectTypes/{id}', params] as const
}

export function getSharedEffectTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedEffectTypesIdQueryKey>
  >({
    queryKey: getSharedEffectTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.EffectTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedEffectTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedEffectTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedEffectTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedEffectTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedEffectsIdQueryKey(params: Parameters<typeof client.Shared.Effects>[0]) {
  return ['Shared', '/Shared/Effects/{id}', params] as const
}

export function getSharedEffectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Effects>[0],
  options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedEffectsIdQueryKey>
  >({
    queryKey: getSharedEffectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.Effects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedEffectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Effects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedEffectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedEffectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Effects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedEffectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedEffectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedFillMapIdQueryKey(params: Parameters<typeof client.Shared.FillMap>[0]) {
  return ['Shared', '/Shared/FillMap/{id}', params] as const
}

export function getSharedFillMapIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillMap>[0],
  options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedFillMapIdQueryKey>
  >({
    queryKey: getSharedFillMapIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.FillMap(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedFillMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillMap>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedFillMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedFillMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillMap>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedFillMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedFillTypesQueryKey() {
  return ['Shared', '/Shared/FillTypes'] as const
}

export function getSharedFillTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.FillTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedFillTypesQueryKey>
  >({
    queryKey: getSharedFillTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.FillTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedFillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.FillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedFillTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedFillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.FillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedFillTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedFillTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/FillTypes/TypeId/{type_id}', params] as const
}

export function getSharedFillTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedFillTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedFillTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.FillTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedFillTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedFillTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedFillTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedFillTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedFillTypesIdQueryKey(
  params: Parameters<typeof client.Shared.FillTypes>[0],
) {
  return ['Shared', '/Shared/FillTypes/{id}', params] as const
}

export function getSharedFillTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedFillTypesIdQueryKey>
  >({
    queryKey: getSharedFillTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.FillTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedFillTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedFillTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedFillTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedFillTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedFillTypesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedGradientFillsIdQueryKey(
  params: Parameters<typeof client.Shared.GradientFills>[0],
) {
  return ['Shared', '/Shared/GradientFills/{id}', params] as const
}

export function getSharedGradientFillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientFills>[0],
  options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedGradientFillsIdQueryKey>
  >({
    queryKey: getSharedGradientFillsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.GradientFills(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedGradientFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientFills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedGradientFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedGradientFillsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedGradientFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientFills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedGradientFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedGradientFillsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedGradientStopsIdQueryKey(
  params: Parameters<typeof client.Shared.GradientStops>[0],
) {
  return ['Shared', '/Shared/GradientStops/{id}', params] as const
}

export function getSharedGradientStopsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientStops>[0],
  options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedGradientStopsIdQueryKey>
  >({
    queryKey: getSharedGradientStopsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.GradientStops(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedGradientStopsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientStops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedGradientStopsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedGradientStopsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedGradientStopsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientStops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedGradientStopsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedGradientStopsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedImageFillsIdQueryKey(
  params: Parameters<typeof client.Shared.ImageFills>[0],
) {
  return ['Shared', '/Shared/ImageFills/{id}', params] as const
}

export function getSharedImageFillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ImageFills>[0],
  options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedImageFillsIdQueryKey>
  >({
    queryKey: getSharedImageFillsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.ImageFills(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedImageFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ImageFills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedImageFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedImageFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedImageFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ImageFills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedImageFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedImageFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedLineEndSizesQueryKey() {
  return ['Shared', '/Shared/LineEndSizes'] as const
}

export function getSharedLineEndSizesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndSizesQueryKey>
  >({
    queryKey: getSharedLineEndSizesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndSizes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndSizes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedLineEndSizesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedLineEndSizes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedLineEndSizesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedLineEndSizesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
) {
  return ['Shared', '/Shared/LineEndSizes/TypeId/{type_id}', params] as const
}

export function getSharedLineEndSizesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndSizesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedLineEndSizesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndSizes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndSizesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedLineEndSizesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedLineEndSizesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedLineEndSizesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedLineEndSizesIdQueryKey(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
) {
  return ['Shared', '/Shared/LineEndSizes/{id}', params] as const
}

export function getSharedLineEndSizesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndSizesIdQueryKey>
  >({
    queryKey: getSharedLineEndSizesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndSizes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedLineEndSizesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedLineEndSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndSizesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedLineEndSizesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedLineEndTypesQueryKey() {
  return ['Shared', '/Shared/LineEndTypes'] as const
}

export function getSharedLineEndTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndTypesQueryKey>
  >({
    queryKey: getSharedLineEndTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedLineEndTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedLineEndTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedLineEndTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedLineEndTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/LineEndTypes/TypeId/{type_id}', params] as const
}

export function getSharedLineEndTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSharedLineEndTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedLineEndTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedLineEndTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedLineEndTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedLineEndTypesIdQueryKey(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
) {
  return ['Shared', '/Shared/LineEndTypes/{id}', params] as const
}

export function getSharedLineEndTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLineEndTypesIdQueryKey>
  >({
    queryKey: getSharedLineEndTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.LineEndTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLineEndTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedLineEndTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedLineEndTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLineEndTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedLineEndTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSharedLinesIdQueryKey(params: Parameters<typeof client.Shared.Lines>[0]) {
  return ['Shared', '/Shared/Lines/{id}', params] as const
}

export function getSharedLinesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Lines>[0],
  options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLinesIdQueryKey>
  >({
    queryKey: getSharedLinesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.Lines(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Lines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedLinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Lines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedLinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedLinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedParagraphIdQueryKey(
  params: Parameters<typeof client.Shared.Paragraph>[0],
) {
  return ['Shared', '/Shared/Paragraph/{id}', params] as const
}

export function getSharedParagraphIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Paragraph>[0],
  options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedParagraphIdQueryKey>
  >({
    queryKey: getSharedParagraphIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.Paragraph(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedParagraphId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Paragraph>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedParagraphIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedParagraphIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedParagraphId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Paragraph>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedParagraphIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedParagraphIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedSolidFillsIdQueryKey(
  params: Parameters<typeof client.Shared.SolidFills>[0],
) {
  return ['Shared', '/Shared/SolidFills/{id}', params] as const
}

export function getSharedSolidFillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.SolidFills>[0],
  options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedSolidFillsIdQueryKey>
  >({
    queryKey: getSharedSolidFillsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.SolidFills(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedSolidFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.SolidFills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedSolidFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedSolidFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedSolidFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.SolidFills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedSolidFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedSolidFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedTextIdQueryKey(params: Parameters<typeof client.Shared.Text>[0]) {
  return ['Shared', '/Shared/Text/{id}', params] as const
}

export function getSharedTextIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Text>[0],
  options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedTextIdQueryKey>
  >({
    queryKey: getSharedTextIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.Text(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedTextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Text>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedTextIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedTextIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedTextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Text>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedTextIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedTextIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSharedTextContainerIdQueryKey(
  params: Parameters<typeof client.Shared.TextContainer>[0],
) {
  return ['Shared', '/Shared/TextContainer/{id}', params] as const
}

export function getSharedTextContainerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.TextContainer>[0],
  options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedTextContainerIdQueryKey>
  >({
    queryKey: getSharedTextContainerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Shared.TextContainer(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSharedTextContainerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.TextContainer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedTextContainerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSharedTextContainerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSharedTextContainerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.TextContainer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedTextContainerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSharedTextContainerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesChildObjectsIdQueryKey(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
) {
  return ['Slides', '/Slides/ChildObjects/{id}', params] as const
}

export function getSlidesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesChildObjectsIdQueryKey>
  >({
    queryKey: getSlidesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesColorMapsIdQueryKey(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
) {
  return ['Slides', '/Slides/ColorMaps/{id}', params] as const
}

export function getSlidesColorMapsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
  options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesColorMapsIdQueryKey>
  >({
    queryKey: getSlidesColorMapsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.ColorMaps(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesColorMapsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesColorMapsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesColorMapsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesColorMapsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesColorMapsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesColorMapsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesDetailsIdQueryKey(params: Parameters<typeof client.Slides.Details>[0]) {
  return ['Slides', '/Slides/Details/{id}', params] as const
}

export function getSlidesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Details>[0],
  options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesDetailsIdQueryKey>
  >({
    queryKey: getSlidesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesGraphicTypesQueryKey() {
  return ['Slides', '/Slides/GraphicTypes'] as const
}

export function getSlidesGraphicTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGraphicTypesQueryKey>
  >({
    queryKey: getSlidesGraphicTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GraphicTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGraphicTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesGraphicTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesGraphicTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesGraphicTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesGraphicTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
) {
  return ['Slides', '/Slides/GraphicTypes/TypeId/{type_id}', params] as const
}

export function getSlidesGraphicTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGraphicTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSlidesGraphicTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GraphicTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGraphicTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesGraphicTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesGraphicTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesGraphicTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesGraphicTypesIdQueryKey(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
) {
  return ['Slides', '/Slides/GraphicTypes/{id}', params] as const
}

export function getSlidesGraphicTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGraphicTypesIdQueryKey>
  >({
    queryKey: getSlidesGraphicTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GraphicTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGraphicTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesGraphicTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesGraphicTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesGraphicTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesGraphicsIdQueryKey(params: Parameters<typeof client.Slides.Graphics>[0]) {
  return ['Slides', '/Slides/Graphics/{id}', params] as const
}

export function getSlidesGraphicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Graphics>[0],
  options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGraphicsIdQueryKey>
  >({
    queryKey: getSlidesGraphicsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.Graphics(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGraphicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Graphics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesGraphicsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesGraphicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Graphics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGraphicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesGraphicsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesGroupElementTypesQueryKey() {
  return ['Slides', '/Slides/GroupElementTypes'] as const
}

export function getSlidesGroupElementTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGroupElementTypesQueryKey>
  >({
    queryKey: getSlidesGroupElementTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GroupElementTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGroupElementTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesGroupElementTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesGroupElementTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesGroupElementTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesGroupElementTypesTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
) {
  return ['Slides', '/Slides/GroupElementTypes/TypeId/{type_id}', params] as const
}

export function getSlidesGroupElementTypesTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGroupElementTypesTypeIdTypeIdQueryKey>
  >({
    queryKey: getSlidesGroupElementTypesTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GroupElementTypes.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGroupElementTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesGroupElementTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesGroupElementTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesGroupElementTypesTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesGroupElementTypesIdQueryKey(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
) {
  return ['Slides', '/Slides/GroupElementTypes/{id}', params] as const
}

export function getSlidesGroupElementTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGroupElementTypesIdQueryKey>
  >({
    queryKey: getSlidesGroupElementTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GroupElementTypes(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGroupElementTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesGroupElementTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesGroupElementTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesGroupElementTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesGroupElementsIdQueryKey(
  params: Parameters<typeof client.Slides.GroupElements>[0],
) {
  return ['Slides', '/Slides/GroupElements/{id}', params] as const
}

export function getSlidesGroupElementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElements>[0],
  options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesGroupElementsIdQueryKey>
  >({
    queryKey: getSlidesGroupElementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.GroupElements(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesGroupElementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesGroupElementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesGroupElementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesGroupElementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesGroupElementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getSlidesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getSlidesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSlidesOpenOfficeXmlIdMutationKey() {
  return ['Slides', '/Slides/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutSlidesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Slides.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSlidesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Slides.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSlidesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSlidesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSlidesSlideMastersIdQueryKey(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
) {
  return ['Slides', '/Slides/SlideMasters/{id}', params] as const
}

export function getSlidesSlideMastersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
  options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesSlideMastersIdQueryKey>
  >({
    queryKey: getSlidesSlideMastersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.SlideMasters(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesSlideMastersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesSlideMastersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSlidesSlideMastersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSlidesSlideMastersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesSlideMastersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSlidesSlideMastersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSlidesSvgIdQueryKey(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/Svg/{id}', params, keyArgs] as const
}

export function getSlidesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesSvgIdQueryKey>
  >({
    queryKey: getSlidesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Slides.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSlidesIdQueryKey(params: Parameters<typeof client.Slides>[0]) {
  return ['Slides', '/Slides/{id}', params] as const
}

export function getSlidesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides>[0],
  options?: Parameters<ReturnType<typeof client.Slides>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSlidesIdQueryKey>
  >({
    queryKey: getSlidesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Slides(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSlidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSlidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSlidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmartArtsChildObjectsIdQueryKey(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
) {
  return ['SmartArts', '/SmartArts/ChildObjects/{id}', params] as const
}

export function getSmartArtsChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmartArtsChildObjectsIdQueryKey>
  >({
    queryKey: getSmartArtsChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SmartArts.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmartArtsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSmartArtsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmartArtsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmartArtsChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSmartArtsDetailsIdQueryKey(
  params: Parameters<typeof client.SmartArts.Details>[0],
) {
  return ['SmartArts', '/SmartArts/Details/{id}', params] as const
}

export function getSmartArtsDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Details>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmartArtsDetailsIdQueryKey>
  >({
    queryKey: getSmartArtsDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SmartArts.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmartArtsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmartArtsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmartArtsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmartArtsDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmartArtsOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getSmartArtsOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmartArtsOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getSmartArtsOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SmartArts.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmartArtsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSmartArtsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmartArtsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmartArtsOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSmartArtsOpenOfficeXmlIdMutationKey() {
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutSmartArtsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmartArtsOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SmartArts.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmartArtsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSmartArtsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmartArtsSvgIdQueryKey(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/Svg/{id}', params, keyArgs] as const
}

export function getSmartArtsSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmartArtsSvgIdQueryKey>
  >({
    queryKey: getSmartArtsSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SmartArts.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmartArtsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmartArtsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmartArtsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmartArtsSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmartArtsIdQueryKey(params: Parameters<typeof client.SmartArts>[0]) {
  return ['SmartArts', '/SmartArts/{id}', params] as const
}

export function getSmartArtsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SmartArts>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmartArtsIdQueryKey>
  >({
    queryKey: getSmartArtsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .SmartArts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSmartArtsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SmartArts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmartArtsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmartArtsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SmartArts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmartArtsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmartArtsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesBordersIdQueryKey(params: Parameters<typeof client.Tables.Borders>[0]) {
  return ['Tables', '/Tables/Borders/{id}', params] as const
}

export function getTablesBordersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Borders>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesBordersIdQueryKey>
  >({
    queryKey: getTablesBordersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Borders(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesBordersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Borders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesBordersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesBordersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesBordersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Borders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesBordersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesBordersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesCellsIdQueryKey(params: Parameters<typeof client.Tables.Cells>[0]) {
  return ['Tables', '/Tables/Cells/{id}', params] as const
}

export function getTablesCellsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Cells>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesCellsIdQueryKey>
  >({
    queryKey: getTablesCellsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Cells(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesCellsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Cells>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesCellsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesCellsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesCellsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Cells>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesCellsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesCellsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesChildObjectsIdQueryKey(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
) {
  return ['Tables', '/Tables/ChildObjects/{id}', params] as const
}

export function getTablesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesChildObjectsIdQueryKey>
  >({
    queryKey: getTablesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTablesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTablesColumnsIdQueryKey(params: Parameters<typeof client.Tables.Columns>[0]) {
  return ['Tables', '/Tables/Columns/{id}', params] as const
}

export function getTablesColumnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Columns>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesColumnsIdQueryKey>
  >({
    queryKey: getTablesColumnsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Columns(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Columns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesColumnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesColumnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Columns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesColumnsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesColumnsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesDetailsIdQueryKey(params: Parameters<typeof client.Tables.Details>[0]) {
  return ['Tables', '/Tables/Details/{id}', params] as const
}

export function getTablesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Details>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesDetailsIdQueryKey>
  >({
    queryKey: getTablesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getTablesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getTablesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTablesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTablesOpenOfficeXmlIdMutationKey() {
  return ['Tables', '/Tables/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutTablesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Tables.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTablesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Tables.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTablesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTablesRowsIdQueryKey(params: Parameters<typeof client.Tables.Rows>[0]) {
  return ['Tables', '/Tables/Rows/{id}', params] as const
}

export function getTablesRowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Rows>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesRowsIdQueryKey>
  >({
    queryKey: getTablesRowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Rows(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Rows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesRowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesRowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Rows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesRowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesRowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesSvgIdQueryKey(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/Svg/{id}', params, keyArgs] as const
}

export function getTablesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesSvgIdQueryKey>
  >({
    queryKey: getTablesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesTableUpdateIdQueryKey(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
) {
  return ['Tables', '/Tables/TableUpdate/{id}', params] as const
}

export function getTablesTableUpdateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableUpdateIdQueryKey>
  >({
    queryKey: getTablesTableUpdateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tables.TableUpdate(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTablesTableUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTablesTableUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesTableUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesTableUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTablesTableUpdateIdMutationKey() {
  return ['Tables', '/Tables/TableUpdate/{id}', 'PUT'] as const
}

export function getPutTablesTableUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Tables.TableUpdate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTablesTableUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Tables.TableUpdate(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTablesTableUpdateIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTablesIdQueryKey(params: Parameters<typeof client.Tables>[0]) {
  return ['Tables', '/Tables/{id}', params] as const
}

export function getTablesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables>[0],
  options?: Parameters<ReturnType<typeof client.Tables>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTablesIdQueryKey>
  >({
    queryKey: getTablesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Tables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTablesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesBackgroundFillsIdQueryKey(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
) {
  return ['Themes', '/Themes/BackgroundFills/{id}', params] as const
}

export function getThemesBackgroundFillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesBackgroundFillsIdQueryKey>
  >({
    queryKey: getThemesBackgroundFillsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.BackgroundFills(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesBackgroundFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesBackgroundFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThemesBackgroundFillsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThemesBackgroundFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesBackgroundFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThemesBackgroundFillsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThemesChildObjectsIdQueryKey(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
) {
  return ['Themes', '/Themes/ChildObjects/{id}', params] as const
}

export function getThemesChildObjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
  options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesChildObjectsIdQueryKey>
  >({
    queryKey: getThemesChildObjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.ChildObjects(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThemesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThemesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesChildObjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThemesChildObjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThemesColorsIdQueryKey(params: Parameters<typeof client.Themes.Colors>[0]) {
  return ['Themes', '/Themes/Colors/{id}', params] as const
}

export function getThemesColorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Colors>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesColorsIdQueryKey>
  >({
    queryKey: getThemesColorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Colors(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Colors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesColorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesColorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Colors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesColorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesColorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesCustomColorsIdQueryKey(
  params: Parameters<typeof client.Themes.CustomColors>[0],
) {
  return ['Themes', '/Themes/CustomColors/{id}', params] as const
}

export function getThemesCustomColorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.CustomColors>[0],
  options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesCustomColorsIdQueryKey>
  >({
    queryKey: getThemesCustomColorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.CustomColors(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesCustomColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.CustomColors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesCustomColorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThemesCustomColorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThemesCustomColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.CustomColors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesCustomColorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThemesCustomColorsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThemesDetailsIdQueryKey(params: Parameters<typeof client.Themes.Details>[0]) {
  return ['Themes', '/Themes/Details/{id}', params] as const
}

export function getThemesDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Details>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesDetailsIdQueryKey>
  >({
    queryKey: getThemesDetailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Details(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesDetailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesEffectMapIdQueryKey(
  params: Parameters<typeof client.Themes.EffectMap>[0],
) {
  return ['Themes', '/Themes/EffectMap/{id}', params] as const
}

export function getThemesEffectMapIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.EffectMap>[0],
  options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesEffectMapIdQueryKey>
  >({
    queryKey: getThemesEffectMapIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.EffectMap(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesEffectMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.EffectMap>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesEffectMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesEffectMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesEffectMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.EffectMap>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesEffectMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesEffectMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesFillsIdQueryKey(params: Parameters<typeof client.Themes.Fills>[0]) {
  return ['Themes', '/Themes/Fills/{id}', params] as const
}

export function getThemesFillsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fills>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesFillsIdQueryKey>
  >({
    queryKey: getThemesFillsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Fills(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesFillsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesFillsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesFontsIdQueryKey(params: Parameters<typeof client.Themes.Fonts>[0]) {
  return ['Themes', '/Themes/Fonts/{id}', params] as const
}

export function getThemesFontsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fonts>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesFontsIdQueryKey>
  >({
    queryKey: getThemesFontsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Fonts(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesFontsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fonts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesFontsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesFontsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesFontsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fonts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesFontsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesFontsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesIntensityQueryKey() {
  return ['Themes', '/Themes/Intensity'] as const
}

export function getThemesIntensityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(options?: Parameters<typeof client.Themes.Intensity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThemesIntensityQueryKey>
  >({
    queryKey: getThemesIntensityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Intensity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesIntensity<
  TData = Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Themes.Intensity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesIntensityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesIntensity<
  TData = Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Themes.Intensity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesIntensityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesIntensityTypeIdTypeIdQueryKey(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
) {
  return ['Themes', '/Themes/Intensity/TypeId/{type_id}', params] as const
}

export function getThemesIntensityTypeIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesIntensityTypeIdTypeIdQueryKey>
  >({
    queryKey: getThemesIntensityTypeIdTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Intensity.TypeId(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesIntensityTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThemesIntensityTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThemesIntensityTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityTypeIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThemesIntensityTypeIdTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThemesIntensityIdQueryKey(
  params: Parameters<typeof client.Themes.Intensity>[0],
) {
  return ['Themes', '/Themes/Intensity/{id}', params] as const
}

export function getThemesIntensityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesIntensityIdQueryKey>
  >({
    queryKey: getThemesIntensityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Intensity(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesIntensityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesIntensityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesIntensityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIntensityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesIntensityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesLineMapIdQueryKey(params: Parameters<typeof client.Themes.LineMap>[0]) {
  return ['Themes', '/Themes/LineMap/{id}', params] as const
}

export function getThemesLineMapIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.LineMap>[0],
  options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesLineMapIdQueryKey>
  >({
    queryKey: getThemesLineMapIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.LineMap(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesLineMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.LineMap>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesLineMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesLineMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesLineMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.LineMap>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesLineMapIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesLineMapIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesOpenOfficeXmlIdQueryKey(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function getThemesOpenOfficeXmlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesOpenOfficeXmlIdQueryKey>
  >({
    queryKey: getThemesOpenOfficeXmlIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.OpenOfficeXml(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThemesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThemesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesOpenOfficeXmlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThemesOpenOfficeXmlIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutThemesOpenOfficeXmlIdMutationKey() {
  return ['Themes', '/Themes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutThemesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Themes.OpenOfficeXml>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThemesOpenOfficeXmlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Themes.OpenOfficeXml(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutThemesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThemesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThemesSvgIdQueryKey(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/Svg/{id}', params, keyArgs] as const
}

export function getThemesSvgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThemesSvgIdQueryKey>
  >({
    queryKey: getThemesSvgIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Themes.Svg(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThemesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesSvgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesSvgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThemesIdQueryKey(params: Parameters<typeof client.Themes>[0]) {
  return ['Themes', '/Themes/{id}', params] as const
}

export function getThemesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes>[0],
  options?: Parameters<ReturnType<typeof client.Themes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThemesIdQueryKey>
  >({
    queryKey: getThemesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Themes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThemesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThemesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
