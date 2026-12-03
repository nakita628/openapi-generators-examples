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

export function getChartsAxesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Axes>[0]>,
) {
  return ['Charts', '/Charts/Axes/{id}', toValue(params)] as const
}

export function getChartsAxesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Axes>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsAxesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.Axes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Axes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsAxesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsAxesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.Axes(toValue(params)).get({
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

export function getChartsAxisDataTypesQueryKey() {
  return ['Charts', '/Charts/AxisDataTypes'] as const
}

export function getChartsAxisDataTypesQueryOptions(
  options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0],
) {
  return {
    queryKey: getChartsAxisDataTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.AxisDataTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsAxisDataTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartsAxisDataTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.AxisDataTypes.get({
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

export function getChartsAxisDataTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0]>,
) {
  return ['Charts', '/Charts/AxisDataTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getChartsAxisDataTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsAxisDataTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.AxisDataTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsAxisDataTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsAxisDataTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.AxisDataTypes.TypeId(toValue(params)).get({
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

export function getChartsAxisDataTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes>[0]>,
) {
  return ['Charts', '/Charts/AxisDataTypes/{id}', toValue(params)] as const
}

export function getChartsAxisDataTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsAxisDataTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.AxisDataTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.AxisDataTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsAxisDataTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsAxisDataTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.AxisDataTypes(toValue(params)).get({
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

export function getChartsChartDataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartData>[0]>,
) {
  return ['Charts', '/Charts/ChartData/{id}', toValue(params)] as const
}

export function getChartsChartDataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartData>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsChartDataIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.ChartData(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartData>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsChartDataIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsChartDataIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.ChartData(toValue(params)).get({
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

export function getChartsChartUpdateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartUpdate>[0]>,
) {
  return ['Charts', '/Charts/ChartUpdate/{id}', toValue(params)] as const
}

export function getChartsChartUpdateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartUpdate>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsChartUpdateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.ChartUpdate(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartUpdate>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsChartUpdateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsChartUpdateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.ChartUpdate(toValue(params)).get({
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

export function getPutChartsChartUpdateIdMutationKey() {
  return ['Charts', '/Charts/ChartUpdate/{id}', 'PUT'] as const
}

export function getPutChartsChartUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartUpdate>[0]>) {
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
      const { data, error } = await client.Charts.ChartUpdate(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChartUpdate>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChildObjects>[0]>,
) {
  return ['Charts', '/Charts/ChildObjects/{id}', toValue(params)] as const
}

export function getChartsChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.ChildObjects(toValue(params)).get({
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

export function getChartsColumnCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ColumnCollections>[0]>,
) {
  return ['Charts', '/Charts/ColumnCollections/{id}', toValue(params)] as const
}

export function getChartsColumnCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ColumnCollections>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsColumnCollectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.ColumnCollections(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.ColumnCollections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsColumnCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsColumnCollectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.ColumnCollections(toValue(params)).get({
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

export function getChartsColumnsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Columns>[0]>,
) {
  return ['Charts', '/Charts/Columns/{id}', toValue(params)] as const
}

export function getChartsColumnsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Columns>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsColumnsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.Columns(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Columns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsColumnsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsColumnsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.Columns(toValue(params)).get({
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

export function getChartsDataPointsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.DataPoints>[0]>,
) {
  return ['Charts', '/Charts/DataPoints/{id}', toValue(params)] as const
}

export function getChartsDataPointsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.DataPoints>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsDataPointsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.DataPoints(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.DataPoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsDataPointsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsDataPointsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.DataPoints(toValue(params)).get({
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

export function getChartsDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Details>[0]>,
) {
  return ['Charts', '/Charts/Details/{id}', toValue(params)] as const
}

export function getChartsDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.Details(toValue(params)).get({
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

export function getChartsOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getChartsOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.OpenOfficeXml(toValue(params)).get({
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

export function getPutChartsOpenOfficeXmlIdMutationKey() {
  return ['Charts', '/Charts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutChartsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Charts.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Charts.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getChartsPlotTypeQueryOptions(
  options?: Parameters<typeof client.Charts.PlotType.get>[0],
) {
  return {
    queryKey: getChartsPlotTypeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.PlotType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartsPlotType<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
          ReturnType<typeof getChartsPlotTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.PlotType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartsPlotTypeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.PlotType.get({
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

export function getChartsPlotTypeTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType.TypeId>[0]>,
) {
  return ['Charts', '/Charts/PlotType/TypeId/{type_id}', toValue(params)] as const
}

export function getChartsPlotTypeTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsPlotTypeTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.PlotType.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsPlotTypeTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsPlotTypeTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.PlotType.TypeId(toValue(params)).get({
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

export function getChartsPlotTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType>[0]>,
) {
  return ['Charts', '/Charts/PlotType/{id}', toValue(params)] as const
}

export function getChartsPlotTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsPlotTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.PlotType(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.PlotType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsPlotTypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsPlotTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.PlotType(toValue(params)).get({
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

export function getChartsRowColQueryKey() {
  return ['Charts', '/Charts/RowCol'] as const
}

export function getChartsRowColQueryOptions(
  options?: Parameters<typeof client.Charts.RowCol.get>[0],
) {
  return {
    queryKey: getChartsRowColQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowCol.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartsRowCol<
  TData = Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
          ReturnType<typeof getChartsRowColQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowCol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartsRowColQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowCol.get({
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

export function getChartsRowColTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol.TypeId>[0]>,
) {
  return ['Charts', '/Charts/RowCol/TypeId/{type_id}', toValue(params)] as const
}

export function getChartsRowColTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowColTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowCol.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowColTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsRowColTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowCol.TypeId(toValue(params)).get({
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

export function getChartsRowColIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol>[0]>,
) {
  return ['Charts', '/Charts/RowCol/{id}', toValue(params)] as const
}

export function getChartsRowColIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowColIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowCol(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCol>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowColIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsRowColIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowCol(toValue(params)).get({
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

export function getChartsRowCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCollections>[0]>,
) {
  return ['Charts', '/Charts/RowCollections/{id}', toValue(params)] as const
}

export function getChartsRowCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCollections>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowCollectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowCollections(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowCollections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsRowCollectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowCollections(toValue(params)).get({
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

export function getChartsRowNameFormatTypesQueryKey() {
  return ['Charts', '/Charts/RowNameFormatTypes'] as const
}

export function getChartsRowNameFormatTypesQueryOptions(
  options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0],
) {
  return {
    queryKey: getChartsRowNameFormatTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowNameFormatTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowNameFormatTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartsRowNameFormatTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowNameFormatTypes.get({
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

export function getChartsRowNameFormatTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0]>,
) {
  return ['Charts', '/Charts/RowNameFormatTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getChartsRowNameFormatTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowNameFormatTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowNameFormatTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowNameFormatTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsRowNameFormatTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowNameFormatTypes.TypeId(toValue(params)).get({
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

export function getChartsRowNameFormatTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes>[0]>,
) {
  return ['Charts', '/Charts/RowNameFormatTypes/{id}', toValue(params)] as const
}

export function getChartsRowNameFormatTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowNameFormatTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.RowNameFormatTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.RowNameFormatTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowNameFormatTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChartsRowNameFormatTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.RowNameFormatTypes(toValue(params)).get({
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

export function getChartsRowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Rows>[0]>,
) {
  return ['Charts', '/Charts/Rows/{id}', toValue(params)] as const
}

export function getChartsRowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Rows>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsRowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.Rows(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Rows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsRowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsRowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.Rows(toValue(params)).get({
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

export function getChartsSvgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/Svg/{id}', toValue(params), keyArgs] as const
}

export function getChartsSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Charts.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Charts.Svg(toValue(params)).get({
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

export function getChartsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Charts>[0]>) {
  return ['Charts', '/Charts/{id}', toValue(params)] as const
}

export function getChartsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts>[0]>,
  options?: Parameters<ReturnType<typeof client.Charts>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Charts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Charts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Charts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectionShapesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.ChildObjects>[0]>,
) {
  return ['ConnectionShapes', '/ConnectionShapes/ChildObjects/{id}', toValue(params)] as const
}

export function getConnectionShapesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionShapesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ConnectionShapes.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionShapesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectionShapesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ConnectionShapes.ChildObjects(toValue(params)).get({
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

export function getConnectionShapesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Details>[0]>,
) {
  return ['ConnectionShapes', '/ConnectionShapes/Details/{id}', toValue(params)] as const
}

export function getConnectionShapesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionShapesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ConnectionShapes.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionShapesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectionShapesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ConnectionShapes.Details(toValue(params)).get({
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

export function getConnectionShapesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ConnectionShapes',
    '/ConnectionShapes/OpenOfficeXml/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConnectionShapesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionShapesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ConnectionShapes.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionShapesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectionShapesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ConnectionShapes.OpenOfficeXml(toValue(params)).get({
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

export function getPutConnectionShapesOpenOfficeXmlIdMutationKey() {
  return ['ConnectionShapes', '/ConnectionShapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutConnectionShapesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.ConnectionShapes.OpenOfficeXml(toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ConnectionShapes', '/ConnectionShapes/Svg/{id}', toValue(params), keyArgs] as const
}

export function getConnectionShapesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionShapesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ConnectionShapes.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionShapesSvgIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConnectionShapesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ConnectionShapes.Svg(toValue(params)).get({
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

export function getConnectionShapesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes>[0]>,
) {
  return ['ConnectionShapes', '/ConnectionShapes/{id}', toValue(params)] as const
}

export function getConnectionShapesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes>[0]>,
  options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionShapesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ConnectionShapes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ConnectionShapes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionShapesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConnectionShapesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ConnectionShapes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Documents.post>[0]
            options?: Parameters<typeof client.Documents.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.ChildObjects>[0]>,
) {
  return ['Documents', '/Documents/ChildObjects/{id}', toValue(params)] as const
}

export function getDocumentsChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Documents.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Documents.ChildObjects(toValue(params)).get({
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

export function getPostDocumentsCloneIdMutationKey() {
  return ['Documents', '/Documents/Clone/{id}', 'POST'] as const
}

export function getPostDocumentsCloneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Documents.Clone>[0]>) {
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
      const { data, error } = await client.Documents.Clone(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.Clone>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDocumentsDocumentTypeQueryOptions(
  options?: Parameters<typeof client.Documents.DocumentType.get>[0],
) {
  return {
    queryKey: getDocumentsDocumentTypeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Documents.DocumentType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Documents.DocumentType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentsDocumentTypeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Documents.DocumentType.get({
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

export function getDocumentsDocumentTypeTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType.TypeId>[0]>,
) {
  return ['Documents', '/Documents/DocumentType/TypeId/{type_id}', toValue(params)] as const
}

export function getDocumentsDocumentTypeTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentTypeTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Documents.DocumentType.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentTypeTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentTypeTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Documents.DocumentType.TypeId(toValue(params)).get({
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

export function getDocumentsDocumentTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType>[0]>,
) {
  return ['Documents', '/Documents/DocumentType/{id}', toValue(params)] as const
}

export function getDocumentsDocumentTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Documents.DocumentType(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.DocumentType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Documents.DocumentType(toValue(params)).get({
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

export function getDocumentsDownloadIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.Download>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Documents', '/Documents/Download/{id}', toValue(params), keyArgs] as const
}

export function getDocumentsDownloadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.Download>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDownloadIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Documents.Download(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents.Download>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDownloadIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDownloadIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Documents.Download(toValue(params)).get({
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

export function getDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents>[0]>,
) {
  return ['Documents', '/Documents/{id}', toValue(params)] as const
}

export function getDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents>[0]>,
  options?: Parameters<ReturnType<typeof client.Documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Documents>[0]>) {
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
      const { data, error } = await client.Documents(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.ChildObjects>[0]>,
) {
  return ['Groups', '/Groups/ChildObjects/{id}', toValue(params)] as const
}

export function getGroupsChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Groups.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupsChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Groups.ChildObjects(toValue(params)).get({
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

export function getGroupsDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Details>[0]>,
) {
  return ['Groups', '/Groups/Details/{id}', toValue(params)] as const
}

export function getGroupsDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Groups.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Groups.Details(toValue(params)).get({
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

export function getGroupsOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getGroupsOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Groups.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupsOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Groups.OpenOfficeXml(toValue(params)).get({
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

export function getPutGroupsOpenOfficeXmlIdMutationKey() {
  return ['Groups', '/Groups/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutGroupsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Groups.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Groups.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/Svg/{id}', toValue(params), keyArgs] as const
}

export function getGroupsSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Groups.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Groups.Svg(toValue(params)).get({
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

export function getGroupsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Groups>[0]>) {
  return ['Groups', '/Groups/{id}', toValue(params)] as const
}

export function getGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups>[0]>,
  options?: Parameters<ReturnType<typeof client.Groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImagesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.ChildObjects>[0]>,
) {
  return ['Images', '/Images/ChildObjects/{id}', toValue(params)] as const
}

export function getImagesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getImagesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.ChildObjects(toValue(params)).get({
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

export function getImagesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Details>[0]>,
) {
  return ['Images', '/Images/Details/{id}', toValue(params)] as const
}

export function getImagesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.Details(toValue(params)).get({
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

export function getPutImagesGetImageIdMutationKey() {
  return ['Images', '/Images/GetImage/{Id}', 'PUT'] as const
}

export function getPutImagesGetImageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Images.GetImage>[0]>) {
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
      const { data, error } = await client.Images.GetImage(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.GetImage>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getImagesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getImagesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.OpenOfficeXml(toValue(params)).get({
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

export function getPutImagesOpenOfficeXmlIdMutationKey() {
  return ['Images', '/Images/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutImagesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Images.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Images.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Svg/{id}', toValue(params), keyArgs] as const
}

export function getImagesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Images.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useImagesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Images.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Images.Svg(toValue(params)).get({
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

export function getImagesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Images>[0]>) {
  return ['Images', '/Images/{id}', toValue(params)] as const
}

export function getImagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Images>[0]>,
  options?: Parameters<ReturnType<typeof client.Images>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShapeTreesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.ChildObjects>[0]>,
) {
  return ['ShapeTrees', '/ShapeTrees/ChildObjects/{id}', toValue(params)] as const
}

export function getShapeTreesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapeTreesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ShapeTrees.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapeTreesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShapeTreesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ShapeTrees.ChildObjects(toValue(params)).get({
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

export function getShapeTreesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Details>[0]>,
) {
  return ['ShapeTrees', '/ShapeTrees/Details/{id}', toValue(params)] as const
}

export function getShapeTreesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapeTreesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ShapeTrees.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapeTreesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShapeTreesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ShapeTrees.Details(toValue(params)).get({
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

export function getShapeTreesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getShapeTreesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapeTreesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ShapeTrees.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapeTreesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShapeTreesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ShapeTrees.OpenOfficeXml(toValue(params)).get({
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

export function getPutShapeTreesOpenOfficeXmlIdMutationKey() {
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutShapeTreesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.ShapeTrees.OpenOfficeXml(toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/Svg/{id}', toValue(params), keyArgs] as const
}

export function getShapeTreesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapeTreesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ShapeTrees.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapeTreesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShapeTreesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ShapeTrees.Svg(toValue(params)).get({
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

export function getShapeTreesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees>[0]>,
) {
  return ['ShapeTrees', '/ShapeTrees/{id}', toValue(params)] as const
}

export function getShapeTreesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees>[0]>,
  options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapeTreesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ShapeTrees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShapeTreesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ShapeTrees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapeTreesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShapeTreesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ShapeTrees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShapesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.ChildObjects>[0]>,
) {
  return ['Shapes', '/Shapes/ChildObjects/{id}', toValue(params)] as const
}

export function getShapesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shapes.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShapesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shapes.ChildObjects(toValue(params)).get({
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

export function getShapesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Details>[0]>,
) {
  return ['Shapes', '/Shapes/Details/{id}', toValue(params)] as const
}

export function getShapesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shapes.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShapesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shapes.Details(toValue(params)).get({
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

export function getShapesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getShapesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shapes.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShapesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shapes.OpenOfficeXml(toValue(params)).get({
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

export function getPutShapesOpenOfficeXmlIdMutationKey() {
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutShapesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Shapes.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Shapes.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/Svg/{id}', toValue(params), keyArgs] as const
}

export function getShapesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shapes.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShapesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShapesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shapes.Svg(toValue(params)).get({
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

export function getShapesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Shapes>[0]>) {
  return ['Shapes', '/Shapes/{id}', toValue(params)] as const
}

export function getShapesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0],
) {
  return {
    queryKey: computed(() => getShapesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Shapes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShapesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Shapes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShapesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShapesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Shapes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSharedColorTransformationAttributesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformationAttributes>[0]>,
) {
  return ['Shared', '/Shared/ColorTransformationAttributes/{id}', toValue(params)] as const
}

export function getSharedColorTransformationAttributesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformationAttributes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedColorTransformationAttributesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ColorTransformationAttributes(
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformationAttributes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedColorTransformationAttributesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedColorTransformationAttributesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ColorTransformationAttributes(
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSharedColorTransformationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformations>[0]>,
) {
  return ['Shared', '/Shared/ColorTransformations/{id}', toValue(params)] as const
}

export function getSharedColorTransformationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformations>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedColorTransformationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ColorTransformations(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTransformations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedColorTransformationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedColorTransformationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ColorTransformations(toValue(params)).get({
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

export function getSharedColorTypesQueryKey() {
  return ['Shared', '/Shared/ColorTypes'] as const
}

export function getSharedColorTypesQueryOptions(
  options?: Parameters<typeof client.Shared.ColorTypes.get>[0],
) {
  return {
    queryKey: getSharedColorTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ColorTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedColorTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedColorTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ColorTypes.get({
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

export function getSharedColorTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/ColorTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedColorTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedColorTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ColorTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedColorTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedColorTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ColorTypes.TypeId(toValue(params)).get({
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

export function getSharedColorTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes>[0]>,
) {
  return ['Shared', '/Shared/ColorTypes/{id}', toValue(params)] as const
}

export function getSharedColorTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedColorTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ColorTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ColorTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedColorTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedColorTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ColorTypes(toValue(params)).get({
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

export function getSharedDashTypesQueryKey() {
  return ['Shared', '/Shared/DashTypes'] as const
}

export function getSharedDashTypesQueryOptions(
  options?: Parameters<typeof client.Shared.DashTypes.get>[0],
) {
  return {
    queryKey: getSharedDashTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.DashTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedDashTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getSharedDashTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.DashTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedDashTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.DashTypes.get({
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

export function getSharedDashTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/DashTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedDashTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedDashTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.DashTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedDashTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedDashTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.DashTypes.TypeId(toValue(params)).get({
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

export function getSharedDashTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes>[0]>,
) {
  return ['Shared', '/Shared/DashTypes/{id}', toValue(params)] as const
}

export function getSharedDashTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedDashTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.DashTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.DashTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedDashTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedDashTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.DashTypes(toValue(params)).get({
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

export function getSharedEffectAttributesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectAttributes>[0]>,
) {
  return ['Shared', '/Shared/EffectAttributes/{id}', toValue(params)] as const
}

export function getSharedEffectAttributesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectAttributes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedEffectAttributesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.EffectAttributes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectAttributes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedEffectAttributesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedEffectAttributesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.EffectAttributes(toValue(params)).get({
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

export function getSharedEffectTypesQueryKey() {
  return ['Shared', '/Shared/EffectTypes'] as const
}

export function getSharedEffectTypesQueryOptions(
  options?: Parameters<typeof client.Shared.EffectTypes.get>[0],
) {
  return {
    queryKey: getSharedEffectTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.EffectTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedEffectTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedEffectTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.EffectTypes.get({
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

export function getSharedEffectTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/EffectTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedEffectTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedEffectTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.EffectTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedEffectTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedEffectTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.EffectTypes.TypeId(toValue(params)).get({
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

export function getSharedEffectTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes>[0]>,
) {
  return ['Shared', '/Shared/EffectTypes/{id}', toValue(params)] as const
}

export function getSharedEffectTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedEffectTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.EffectTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.EffectTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedEffectTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedEffectTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.EffectTypes(toValue(params)).get({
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

export function getSharedEffectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Effects>[0]>,
) {
  return ['Shared', '/Shared/Effects/{id}', toValue(params)] as const
}

export function getSharedEffectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Effects>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedEffectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.Effects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Effects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedEffectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedEffectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.Effects(toValue(params)).get({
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

export function getSharedFillMapIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillMap>[0]>,
) {
  return ['Shared', '/Shared/FillMap/{id}', toValue(params)] as const
}

export function getSharedFillMapIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillMap>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedFillMapIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.FillMap(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillMap>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedFillMapIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedFillMapIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.FillMap(toValue(params)).get({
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

export function getSharedFillTypesQueryKey() {
  return ['Shared', '/Shared/FillTypes'] as const
}

export function getSharedFillTypesQueryOptions(
  options?: Parameters<typeof client.Shared.FillTypes.get>[0],
) {
  return {
    queryKey: getSharedFillTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.FillTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedFillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getSharedFillTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.FillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedFillTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.FillTypes.get({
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

export function getSharedFillTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/FillTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedFillTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedFillTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.FillTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedFillTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedFillTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.FillTypes.TypeId(toValue(params)).get({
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

export function getSharedFillTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes>[0]>,
) {
  return ['Shared', '/Shared/FillTypes/{id}', toValue(params)] as const
}

export function getSharedFillTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedFillTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.FillTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.FillTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedFillTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedFillTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.FillTypes(toValue(params)).get({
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

export function getSharedGradientFillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientFills>[0]>,
) {
  return ['Shared', '/Shared/GradientFills/{id}', toValue(params)] as const
}

export function getSharedGradientFillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientFills>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedGradientFillsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.GradientFills(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientFills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedGradientFillsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedGradientFillsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.GradientFills(toValue(params)).get({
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

export function getSharedGradientStopsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientStops>[0]>,
) {
  return ['Shared', '/Shared/GradientStops/{id}', toValue(params)] as const
}

export function getSharedGradientStopsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientStops>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedGradientStopsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.GradientStops(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.GradientStops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedGradientStopsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedGradientStopsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.GradientStops(toValue(params)).get({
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

export function getSharedImageFillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ImageFills>[0]>,
) {
  return ['Shared', '/Shared/ImageFills/{id}', toValue(params)] as const
}

export function getSharedImageFillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ImageFills>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedImageFillsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.ImageFills(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.ImageFills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedImageFillsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedImageFillsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.ImageFills(toValue(params)).get({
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

export function getSharedLineEndSizesQueryKey() {
  return ['Shared', '/Shared/LineEndSizes'] as const
}

export function getSharedLineEndSizesQueryOptions(
  options?: Parameters<typeof client.Shared.LineEndSizes.get>[0],
) {
  return {
    queryKey: getSharedLineEndSizesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndSizes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndSizesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedLineEndSizesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndSizes.get({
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

export function getSharedLineEndSizesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/LineEndSizes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedLineEndSizesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLineEndSizesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndSizes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndSizesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedLineEndSizesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndSizes.TypeId(toValue(params)).get({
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

export function getSharedLineEndSizesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes>[0]>,
) {
  return ['Shared', '/Shared/LineEndSizes/{id}', toValue(params)] as const
}

export function getSharedLineEndSizesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLineEndSizesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndSizes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndSizes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndSizesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedLineEndSizesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndSizes(toValue(params)).get({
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

export function getSharedLineEndTypesQueryKey() {
  return ['Shared', '/Shared/LineEndTypes'] as const
}

export function getSharedLineEndTypesQueryOptions(
  options?: Parameters<typeof client.Shared.LineEndTypes.get>[0],
) {
  return {
    queryKey: getSharedLineEndTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedLineEndTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndTypes.get({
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

export function getSharedLineEndTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes.TypeId>[0]>,
) {
  return ['Shared', '/Shared/LineEndTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSharedLineEndTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLineEndTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedLineEndTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndTypes.TypeId(toValue(params)).get({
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

export function getSharedLineEndTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes>[0]>,
) {
  return ['Shared', '/Shared/LineEndTypes/{id}', toValue(params)] as const
}

export function getSharedLineEndTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLineEndTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.LineEndTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.LineEndTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLineEndTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedLineEndTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.LineEndTypes(toValue(params)).get({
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

export function getSharedLinesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Lines>[0]>,
) {
  return ['Shared', '/Shared/Lines/{id}', toValue(params)] as const
}

export function getSharedLinesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Lines>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLinesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.Lines(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Lines>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLinesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedLinesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.Lines(toValue(params)).get({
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

export function getSharedParagraphIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Paragraph>[0]>,
) {
  return ['Shared', '/Shared/Paragraph/{id}', toValue(params)] as const
}

export function getSharedParagraphIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Paragraph>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedParagraphIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.Paragraph(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Paragraph>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedParagraphIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedParagraphIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.Paragraph(toValue(params)).get({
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

export function getSharedSolidFillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.SolidFills>[0]>,
) {
  return ['Shared', '/Shared/SolidFills/{id}', toValue(params)] as const
}

export function getSharedSolidFillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.SolidFills>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedSolidFillsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.SolidFills(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.SolidFills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedSolidFillsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedSolidFillsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.SolidFills(toValue(params)).get({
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

export function getSharedTextIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Text>[0]>,
) {
  return ['Shared', '/Shared/Text/{id}', toValue(params)] as const
}

export function getSharedTextIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Text>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedTextIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.Text(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.Text>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedTextIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedTextIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.Text(toValue(params)).get({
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

export function getSharedTextContainerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.TextContainer>[0]>,
) {
  return ['Shared', '/Shared/TextContainer/{id}', toValue(params)] as const
}

export function getSharedTextContainerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.TextContainer>[0]>,
  options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedTextContainerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Shared.TextContainer(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Shared.TextContainer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedTextContainerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSharedTextContainerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Shared.TextContainer(toValue(params)).get({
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

export function getSlidesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ChildObjects>[0]>,
) {
  return ['Slides', '/Slides/ChildObjects/{id}', toValue(params)] as const
}

export function getSlidesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.ChildObjects(toValue(params)).get({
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

export function getSlidesColorMapsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ColorMaps>[0]>,
) {
  return ['Slides', '/Slides/ColorMaps/{id}', toValue(params)] as const
}

export function getSlidesColorMapsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ColorMaps>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesColorMapsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.ColorMaps(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.ColorMaps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesColorMapsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSlidesColorMapsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.ColorMaps(toValue(params)).get({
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

export function getSlidesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Details>[0]>,
) {
  return ['Slides', '/Slides/Details/{id}', toValue(params)] as const
}

export function getSlidesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSlidesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.Details(toValue(params)).get({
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

export function getSlidesGraphicTypesQueryKey() {
  return ['Slides', '/Slides/GraphicTypes'] as const
}

export function getSlidesGraphicTypesQueryOptions(
  options?: Parameters<typeof client.Slides.GraphicTypes.get>[0],
) {
  return {
    queryKey: getSlidesGraphicTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GraphicTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGraphicTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSlidesGraphicTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GraphicTypes.get({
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

export function getSlidesGraphicTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes.TypeId>[0]>,
) {
  return ['Slides', '/Slides/GraphicTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSlidesGraphicTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGraphicTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GraphicTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGraphicTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesGraphicTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GraphicTypes.TypeId(toValue(params)).get({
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

export function getSlidesGraphicTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes>[0]>,
) {
  return ['Slides', '/Slides/GraphicTypes/{id}', toValue(params)] as const
}

export function getSlidesGraphicTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGraphicTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GraphicTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GraphicTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGraphicTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesGraphicTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GraphicTypes(toValue(params)).get({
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

export function getSlidesGraphicsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Graphics>[0]>,
) {
  return ['Slides', '/Slides/Graphics/{id}', toValue(params)] as const
}

export function getSlidesGraphicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Graphics>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGraphicsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.Graphics(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Graphics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGraphicsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSlidesGraphicsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.Graphics(toValue(params)).get({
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

export function getSlidesGroupElementTypesQueryKey() {
  return ['Slides', '/Slides/GroupElementTypes'] as const
}

export function getSlidesGroupElementTypesQueryOptions(
  options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0],
) {
  return {
    queryKey: getSlidesGroupElementTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GroupElementTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGroupElementTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSlidesGroupElementTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GroupElementTypes.get({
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

export function getSlidesGroupElementTypesTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0]>,
) {
  return ['Slides', '/Slides/GroupElementTypes/TypeId/{type_id}', toValue(params)] as const
}

export function getSlidesGroupElementTypesTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGroupElementTypesTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GroupElementTypes.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGroupElementTypesTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesGroupElementTypesTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GroupElementTypes.TypeId(toValue(params)).get({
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

export function getSlidesGroupElementTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes>[0]>,
) {
  return ['Slides', '/Slides/GroupElementTypes/{id}', toValue(params)] as const
}

export function getSlidesGroupElementTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGroupElementTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GroupElementTypes(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElementTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGroupElementTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesGroupElementTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GroupElementTypes(toValue(params)).get({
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

export function getSlidesGroupElementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElements>[0]>,
) {
  return ['Slides', '/Slides/GroupElements/{id}', toValue(params)] as const
}

export function getSlidesGroupElementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElements>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesGroupElementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.GroupElements(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.GroupElements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesGroupElementsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesGroupElementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.GroupElements(toValue(params)).get({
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

export function getSlidesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getSlidesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.OpenOfficeXml(toValue(params)).get({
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

export function getPutSlidesOpenOfficeXmlIdMutationKey() {
  return ['Slides', '/Slides/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutSlidesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Slides.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Slides.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.SlideMasters>[0]>,
) {
  return ['Slides', '/Slides/SlideMasters/{id}', toValue(params)] as const
}

export function getSlidesSlideMastersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.SlideMasters>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesSlideMastersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.SlideMasters(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.SlideMasters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesSlideMastersIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSlidesSlideMastersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.SlideMasters(toValue(params)).get({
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

export function getSlidesSvgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/Svg/{id}', toValue(params), keyArgs] as const
}

export function getSlidesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Slides.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSlidesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSlidesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Slides.Svg(toValue(params)).get({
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

export function getSlidesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Slides>[0]>) {
  return ['Slides', '/Slides/{id}', toValue(params)] as const
}

export function getSlidesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides>[0]>,
  options?: Parameters<ReturnType<typeof client.Slides>['get']>[0],
) {
  return {
    queryKey: computed(() => getSlidesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Slides(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSlidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Slides>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSlidesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSlidesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Slides(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSmartArtsChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.ChildObjects>[0]>,
) {
  return ['SmartArts', '/SmartArts/ChildObjects/{id}', toValue(params)] as const
}

export function getSmartArtsChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmartArtsChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SmartArts.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmartArtsChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSmartArtsChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SmartArts.ChildObjects(toValue(params)).get({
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

export function getSmartArtsDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Details>[0]>,
) {
  return ['SmartArts', '/SmartArts/Details/{id}', toValue(params)] as const
}

export function getSmartArtsDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmartArtsDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SmartArts.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmartArtsDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmartArtsDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SmartArts.Details(toValue(params)).get({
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

export function getSmartArtsOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getSmartArtsOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmartArtsOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SmartArts.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmartArtsOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSmartArtsOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SmartArts.OpenOfficeXml(toValue(params)).get({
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

export function getPutSmartArtsOpenOfficeXmlIdMutationKey() {
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutSmartArtsOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.SmartArts.OpenOfficeXml(toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/Svg/{id}', toValue(params), keyArgs] as const
}

export function getSmartArtsSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmartArtsSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.SmartArts.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmartArtsSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmartArtsSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.SmartArts.Svg(toValue(params)).get({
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

export function getSmartArtsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts>[0]>,
) {
  return ['SmartArts', '/SmartArts/{id}', toValue(params)] as const
}

export function getSmartArtsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts>[0]>,
  options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmartArtsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .SmartArts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmartArtsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.SmartArts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmartArtsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmartArtsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .SmartArts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTablesBordersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Borders>[0]>,
) {
  return ['Tables', '/Tables/Borders/{id}', toValue(params)] as const
}

export function getTablesBordersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Borders>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesBordersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Borders(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Borders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesBordersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesBordersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Borders(toValue(params)).get({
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

export function getTablesCellsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Cells>[0]>,
) {
  return ['Tables', '/Tables/Cells/{id}', toValue(params)] as const
}

export function getTablesCellsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Cells>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesCellsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Cells(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Cells>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesCellsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesCellsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Cells(toValue(params)).get({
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

export function getTablesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.ChildObjects>[0]>,
) {
  return ['Tables', '/Tables/ChildObjects/{id}', toValue(params)] as const
}

export function getTablesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTablesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.ChildObjects(toValue(params)).get({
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

export function getTablesColumnsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Columns>[0]>,
) {
  return ['Tables', '/Tables/Columns/{id}', toValue(params)] as const
}

export function getTablesColumnsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Columns>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesColumnsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Columns(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Columns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesColumnsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesColumnsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Columns(toValue(params)).get({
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

export function getTablesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Details>[0]>,
) {
  return ['Tables', '/Tables/Details/{id}', toValue(params)] as const
}

export function getTablesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Details(toValue(params)).get({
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

export function getTablesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getTablesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTablesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.OpenOfficeXml(toValue(params)).get({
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

export function getPutTablesOpenOfficeXmlIdMutationKey() {
  return ['Tables', '/Tables/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutTablesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Tables.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Tables.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTablesRowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Rows>[0]>,
) {
  return ['Tables', '/Tables/Rows/{id}', toValue(params)] as const
}

export function getTablesRowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Rows>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesRowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Rows(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Rows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesRowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesRowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Rows(toValue(params)).get({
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

export function getTablesSvgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/Svg/{id}', toValue(params), keyArgs] as const
}

export function getTablesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTablesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.Svg(toValue(params)).get({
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

export function getTablesTableUpdateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.TableUpdate>[0]>,
) {
  return ['Tables', '/Tables/TableUpdate/{id}', toValue(params)] as const
}

export function getTablesTableUpdateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.TableUpdate>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesTableUpdateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tables.TableUpdate(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.TableUpdate>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesTableUpdateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTablesTableUpdateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tables.TableUpdate(toValue(params)).get({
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

export function getPutTablesTableUpdateIdMutationKey() {
  return ['Tables', '/Tables/TableUpdate/{id}', 'PUT'] as const
}

export function getPutTablesTableUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Tables.TableUpdate>[0]>) {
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
      const { data, error } = await client.Tables.TableUpdate(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tables.TableUpdate>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTablesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Tables>[0]>) {
  return ['Tables', '/Tables/{id}', toValue(params)] as const
}

export function getTablesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables>[0]>,
  options?: Parameters<ReturnType<typeof client.Tables>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Tables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTablesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Tables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getThemesBackgroundFillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.BackgroundFills>[0]>,
) {
  return ['Themes', '/Themes/BackgroundFills/{id}', toValue(params)] as const
}

export function getThemesBackgroundFillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.BackgroundFills>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesBackgroundFillsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.BackgroundFills(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.BackgroundFills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesBackgroundFillsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getThemesBackgroundFillsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.BackgroundFills(toValue(params)).get({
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

export function getThemesChildObjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.ChildObjects>[0]>,
) {
  return ['Themes', '/Themes/ChildObjects/{id}', toValue(params)] as const
}

export function getThemesChildObjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.ChildObjects>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesChildObjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.ChildObjects(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.ChildObjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesChildObjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getThemesChildObjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.ChildObjects(toValue(params)).get({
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

export function getThemesColorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Colors>[0]>,
) {
  return ['Themes', '/Themes/Colors/{id}', toValue(params)] as const
}

export function getThemesColorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Colors>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesColorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Colors(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Colors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesColorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesColorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Colors(toValue(params)).get({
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

export function getThemesCustomColorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.CustomColors>[0]>,
) {
  return ['Themes', '/Themes/CustomColors/{id}', toValue(params)] as const
}

export function getThemesCustomColorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.CustomColors>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesCustomColorsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.CustomColors(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.CustomColors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesCustomColorsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getThemesCustomColorsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.CustomColors(toValue(params)).get({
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

export function getThemesDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Details>[0]>,
) {
  return ['Themes', '/Themes/Details/{id}', toValue(params)] as const
}

export function getThemesDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Details>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesDetailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Details(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesDetailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Details(toValue(params)).get({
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

export function getThemesEffectMapIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.EffectMap>[0]>,
) {
  return ['Themes', '/Themes/EffectMap/{id}', toValue(params)] as const
}

export function getThemesEffectMapIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.EffectMap>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesEffectMapIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.EffectMap(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.EffectMap>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesEffectMapIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesEffectMapIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.EffectMap(toValue(params)).get({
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

export function getThemesFillsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fills>[0]>,
) {
  return ['Themes', '/Themes/Fills/{id}', toValue(params)] as const
}

export function getThemesFillsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fills>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesFillsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Fills(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesFillsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesFillsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Fills(toValue(params)).get({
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

export function getThemesFontsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fonts>[0]>,
) {
  return ['Themes', '/Themes/Fonts/{id}', toValue(params)] as const
}

export function getThemesFontsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fonts>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesFontsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Fonts(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Fonts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesFontsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesFontsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Fonts(toValue(params)).get({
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

export function getThemesIntensityQueryKey() {
  return ['Themes', '/Themes/Intensity'] as const
}

export function getThemesIntensityQueryOptions(
  options?: Parameters<typeof client.Themes.Intensity.get>[0],
) {
  return {
    queryKey: getThemesIntensityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Intensity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useThemesIntensity<
  TData = Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
          ReturnType<typeof getThemesIntensityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Themes.Intensity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getThemesIntensityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Intensity.get({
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

export function getThemesIntensityTypeIdTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity.TypeId>[0]>,
) {
  return ['Themes', '/Themes/Intensity/TypeId/{type_id}', toValue(params)] as const
}

export function getThemesIntensityTypeIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity.TypeId>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesIntensityTypeIdTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Intensity.TypeId(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity.TypeId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesIntensityTypeIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getThemesIntensityTypeIdTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Intensity.TypeId(toValue(params)).get({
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

export function getThemesIntensityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity>[0]>,
) {
  return ['Themes', '/Themes/Intensity/{id}', toValue(params)] as const
}

export function getThemesIntensityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesIntensityIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Intensity(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Intensity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesIntensityIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesIntensityIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Intensity(toValue(params)).get({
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

export function getThemesLineMapIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.LineMap>[0]>,
) {
  return ['Themes', '/Themes/LineMap/{id}', toValue(params)] as const
}

export function getThemesLineMapIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.LineMap>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesLineMapIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.LineMap(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.LineMap>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesLineMapIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesLineMapIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.LineMap(toValue(params)).get({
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

export function getThemesOpenOfficeXmlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/OpenOfficeXml/{id}', toValue(params), keyArgs] as const
}

export function getThemesOpenOfficeXmlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.OpenOfficeXml>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesOpenOfficeXmlIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.OpenOfficeXml(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.OpenOfficeXml>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesOpenOfficeXmlIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getThemesOpenOfficeXmlIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.OpenOfficeXml(toValue(params)).get({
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

export function getPutThemesOpenOfficeXmlIdMutationKey() {
  return ['Themes', '/Themes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function getPutThemesOpenOfficeXmlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Themes.OpenOfficeXml>[0]>) {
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
      const { data, error } = await client.Themes.OpenOfficeXml(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.OpenOfficeXml>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/Svg/{id}', toValue(params), keyArgs] as const
}

export function getThemesSvgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Svg>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesSvgIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Themes.Svg(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useThemesSvgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes.Svg>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesSvgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesSvgIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Themes.Svg(toValue(params)).get({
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

export function getThemesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Themes>[0]>) {
  return ['Themes', '/Themes/{id}', toValue(params)] as const
}

export function getThemesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes>[0]>,
  options?: Parameters<ReturnType<typeof client.Themes>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Themes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Themes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Themes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
