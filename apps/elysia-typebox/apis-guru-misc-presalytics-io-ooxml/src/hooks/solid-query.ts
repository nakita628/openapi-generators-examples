import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createChartsAxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.Axes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsAxesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsAxesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsAxisDataTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsAxisDataTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsAxisDataTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createChartsAxisDataTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsAxisDataTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsAxisDataTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsAxisDataTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsAxisDataTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsAxisDataTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsChartDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.ChartData>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsChartDataIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsChartDataIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsChartUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsChartUpdateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsChartUpdateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutChartsChartUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChartsChartUpdateIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createChartsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsColumnCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsColumnCollectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsColumnCollectionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.Columns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsColumnsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsColumnsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsDataPointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.DataPoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsDataPointsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsDataPointsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutChartsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChartsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createChartsPlotType<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChartsPlotTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.PlotType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsPlotTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createChartsPlotTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsPlotTypeTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsPlotTypeTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsPlotTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.PlotType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsPlotTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsPlotTypeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsRowCol<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowColQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowCol.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsRowColQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createChartsRowColTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowColTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsRowColTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsRowColId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.RowCol>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowColIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsRowColIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsRowCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.RowCollections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowCollectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsRowCollectionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsRowNameFormatTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowNameFormatTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsRowNameFormatTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createChartsRowNameFormatTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowNameFormatTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsRowNameFormatTypesTypeIdTypeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createChartsRowNameFormatTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowNameFormatTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getChartsRowNameFormatTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createChartsRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Charts.Rows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsRowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsRowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Charts.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createChartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Charts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChartsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createConnectionShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionShapesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionShapesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConnectionShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionShapesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionShapesDetailsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConnectionShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionShapesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutConnectionShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConnectionShapesOpenOfficeXmlIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createConnectionShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionShapesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionShapesSvgIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConnectionShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ConnectionShapes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionShapesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionShapesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Documents.post>[0]
            options?: Parameters<typeof client.Documents.post>[1]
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
    const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocumentsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Documents.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostDocumentsCloneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Documents.Clone>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsCloneIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDocumentsDocumentType<
  TData = Extract<
    Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsDocumentTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Documents.DocumentType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsDocumentTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDocumentsDocumentTypeTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsDocumentTypeTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsDocumentTypeTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDocumentsDocumentTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Documents.DocumentType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsDocumentTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsDocumentTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDocumentsDownloadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Documents.Download>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsDownloadIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsDownloadIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGroupsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Groups.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGroupsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Groups.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGroupsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutGroupsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGroupsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGroupsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Groups.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createImagesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createImagesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutImagesGetImageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Images.GetImage>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutImagesGetImageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createImagesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImagesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutImagesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutImagesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createImagesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Images.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Images>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShapeTreesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapeTreesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShapeTreesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShapeTreesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ShapeTrees.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapeTreesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShapeTreesDetailsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShapeTreesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapeTreesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShapeTreesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutShapeTreesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShapeTreesOpenOfficeXmlIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShapeTreesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapeTreesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShapeTreesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShapeTreesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ShapeTrees>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapeTreesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShapeTreesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShapesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShapesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShapesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shapes.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShapesDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShapesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShapesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutShapesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Shapes.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShapesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Shapes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShapesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShapesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedColorTransformationAttributesId<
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
  params: () => Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedColorTransformationAttributesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedColorTransformationAttributesIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSharedColorTransformationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedColorTransformationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedColorTransformationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedColorTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedColorTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedColorTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedColorTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedColorTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedColorTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedColorTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.ColorTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedColorTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedColorTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedDashTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSharedDashTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.DashTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedDashTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedDashTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedDashTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedDashTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedDashTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.DashTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedDashTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedDashTypesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedEffectAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedEffectAttributesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedEffectAttributesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedEffectTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedEffectTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedEffectTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedEffectTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedEffectTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedEffectTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedEffectTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.EffectTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedEffectTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedEffectTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedEffectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.Effects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedEffectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedEffectsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedFillMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.FillMap>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedFillMapIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedFillMapIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedFillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSharedFillTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.FillTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedFillTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedFillTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedFillTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedFillTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedFillTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.FillTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedFillTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedFillTypesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedGradientFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.GradientFills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedGradientFillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedGradientFillsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedGradientStopsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.GradientStops>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedGradientStopsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedGradientStopsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedImageFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.ImageFills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedImageFillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedImageFillsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedLineEndSizes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndSizesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLineEndSizesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedLineEndSizesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndSizesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedLineEndSizesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedLineEndSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndSizesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedLineEndSizesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedLineEndTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLineEndTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSharedLineEndTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedLineEndTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedLineEndTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLineEndTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedLineEndTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.Lines>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLinesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLinesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedParagraphId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.Paragraph>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedParagraphIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedParagraphIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedSolidFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.SolidFills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedSolidFillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedSolidFillsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSharedTextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.Text>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedTextIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedTextIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSharedTextContainerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Shared.TextContainer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedTextContainerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSharedTextContainerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesColorMapsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.ColorMaps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesColorMapsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesColorMapsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSlidesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSlidesGraphicTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGraphicTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesGraphicTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSlidesGraphicTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGraphicTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesGraphicTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesGraphicTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGraphicTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesGraphicTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesGraphicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.Graphics>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGraphicsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesGraphicsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSlidesGroupElementTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGroupElementTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesGroupElementTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSlidesGroupElementTypesTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGroupElementTypesTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesGroupElementTypesTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesGroupElementTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGroupElementTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesGroupElementTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesGroupElementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.GroupElements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesGroupElementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesGroupElementsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutSlidesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSlidesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSlidesSlideMastersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Slides.SlideMasters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesSlideMastersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSlidesSlideMastersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSlidesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Slides.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Slides>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSlidesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSlidesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSmartArtsChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmartArtsChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSmartArtsChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSmartArtsDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.SmartArts.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmartArtsDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSmartArtsDetailsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSmartArtsOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmartArtsOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSmartArtsOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutSmartArtsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSmartArtsOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSmartArtsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.SmartArts.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmartArtsSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSmartArtsSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSmartArtsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.SmartArts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmartArtsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSmartArtsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesBordersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.Borders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesBordersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesBordersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesCellsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.Cells>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesCellsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesCellsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTablesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTablesColumnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.Columns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesColumnsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesColumnsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTablesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutTablesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTablesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTablesRowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.Rows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesRowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesRowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Tables.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTablesTableUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Tables.TableUpdate>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesTableUpdateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTablesTableUpdateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutTablesTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Tables.TableUpdate>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTablesTableUpdateIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTablesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Tables>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesBackgroundFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesBackgroundFillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThemesBackgroundFillsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createThemesChildObjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.ChildObjects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesChildObjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThemesChildObjectsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createThemesColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Colors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesColorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesColorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesCustomColorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.CustomColors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesCustomColorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThemesCustomColorsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createThemesDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Details>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesDetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesDetailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesEffectMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.EffectMap>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesEffectMapIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesEffectMapIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesFillsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Fills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesFillsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesFillsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesFontsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Fonts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesFontsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesFontsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesIntensity<
  TData = Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getThemesIntensityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Themes.Intensity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesIntensityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createThemesIntensityTypeIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesIntensityTypeIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThemesIntensityTypeIdTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createThemesIntensityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.Intensity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesIntensityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesIntensityIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesLineMapId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.LineMap>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesLineMapIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesLineMapIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesOpenOfficeXmlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesOpenOfficeXmlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThemesOpenOfficeXmlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutThemesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutThemesOpenOfficeXmlIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createThemesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Themes.Svg>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesSvgIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesSvgIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Themes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThemesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getThemesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
