import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetChartsAxesIdKey(params: Parameters<typeof client.Charts.Axes>[0]) {
  return ['Charts', '/Charts/Axes/{id}', params] as const
}

export function useGetChartsAxesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Axes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsAxesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Axes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsAxesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Axes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Axes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsAxesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Axes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Axes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsAxisDataTypesKey() {
  return ['Charts', '/Charts/AxisDataTypes'] as const
}

export function useGetChartsAxisDataTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsAxisDataTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.AxisDataTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Charts.AxisDataTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsAxisDataTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
) {
  return ['Charts', '/Charts/AxisDataTypes/TypeId/{type_id}', params] as const
}

export function useGetChartsAxisDataTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsAxisDataTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsAxisDataTypesIdKey(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
) {
  return ['Charts', '/Charts/AxisDataTypes/{id}', params] as const
}

export function useGetChartsAxisDataTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsAxisDataTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.AxisDataTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.AxisDataTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsAxisDataTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.AxisDataTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.AxisDataTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsChartDataIdKey(params: Parameters<typeof client.Charts.ChartData>[0]) {
  return ['Charts', '/Charts/ChartData/{id}', params] as const
}

export function useGetChartsChartDataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChartDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChartData(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsChartDataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChartData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChartDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartData>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChartData(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsChartUpdateIdKey(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
) {
  return ['Charts', '/Charts/ChartUpdate/{id}', params] as const
}

export function useGetChartsChartUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChartUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChartUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsChartUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChartUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChartUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChartsChartUpdateIdKey() {
  return ['Charts', '/Charts/ChartUpdate/{id}', 'PUT'] as const
}

export function usePutChartsChartUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChartUpdate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChartsChartUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChartUpdate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Charts.ChartUpdate>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Charts.ChartUpdate(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChartsChildObjectsIdKey(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
) {
  return ['Charts', '/Charts/ChildObjects/{id}', params] as const
}

export function useGetChartsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsColumnCollectionsIdKey(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
) {
  return ['Charts', '/Charts/ColumnCollections/{id}', params] as const
}

export function useGetChartsColumnCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsColumnCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ColumnCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsColumnCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.ColumnCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.ColumnCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsColumnCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.ColumnCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.ColumnCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsColumnsIdKey(params: Parameters<typeof client.Charts.Columns>[0]) {
  return ['Charts', '/Charts/Columns/{id}', params] as const
}

export function useGetChartsColumnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Columns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsColumnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Columns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsColumnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Columns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Columns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsColumnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Columns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsDataPointsIdKey(
  params: Parameters<typeof client.Charts.DataPoints>[0],
) {
  return ['Charts', '/Charts/DataPoints/{id}', params] as const
}

export function useGetChartsDataPointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.DataPoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsDataPointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.DataPoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsDataPointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.DataPoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.DataPoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsDataPointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.DataPoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.DataPoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsDetailsIdKey(params: Parameters<typeof client.Charts.Details>[0]) {
  return ['Charts', '/Charts/Details/{id}', params] as const
}

export function useGetChartsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetChartsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChartsOpenOfficeXmlIdKey() {
  return ['Charts', '/Charts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutChartsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChartsOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Charts.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Charts.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChartsPlotTypeKey() {
  return ['Charts', '/Charts/PlotType'] as const
}

export function useGetChartsPlotType<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.PlotType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsPlotTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsPlotType<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.PlotType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.PlotType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsPlotTypeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Charts.PlotType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsPlotTypeTypeIdTypeIdKey(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
) {
  return ['Charts', '/Charts/PlotType/TypeId/{type_id}', params] as const
}

export function useGetChartsPlotTypeTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsPlotTypeTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsPlotTypeTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsPlotTypeTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsPlotTypeIdKey(params: Parameters<typeof client.Charts.PlotType>[0]) {
  return ['Charts', '/Charts/PlotType/{id}', params] as const
}

export function useGetChartsPlotTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsPlotTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsPlotTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.PlotType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.PlotType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsPlotTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.PlotType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.PlotType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowColKey() {
  return ['Charts', '/Charts/RowCol'] as const
}

export function useGetChartsRowCol<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.RowCol.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsRowColKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowCol<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowCol.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.RowCol.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsRowColKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Charts.RowCol.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowColTypeIdTypeIdKey(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
) {
  return ['Charts', '/Charts/RowCol/TypeId/{type_id}', params] as const
}

export function useGetChartsRowColTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowColTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowColTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowColTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowColIdKey(params: Parameters<typeof client.Charts.RowCol>[0]) {
  return ['Charts', '/Charts/RowCol/{id}', params] as const
}

export function useGetChartsRowColId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowColIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowColId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCol>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCol>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowColIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCol>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCol(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowCollectionsIdKey(
  params: Parameters<typeof client.Charts.RowCollections>[0],
) {
  return ['Charts', '/Charts/RowCollections/{id}', params] as const
}

export function useGetChartsRowCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowNameFormatTypesKey() {
  return ['Charts', '/Charts/RowNameFormatTypes'] as const
}

export function useGetChartsRowNameFormatTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowNameFormatTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowNameFormatTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Charts.RowNameFormatTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Charts.RowNameFormatTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowNameFormatTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowNameFormatTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
) {
  return ['Charts', '/Charts/RowNameFormatTypes/TypeId/{type_id}', params] as const
}

export function useGetChartsRowNameFormatTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Charts.RowNameFormatTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowNameFormatTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Charts.RowNameFormatTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowNameFormatTypesIdKey(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
) {
  return ['Charts', '/Charts/RowNameFormatTypes/{id}', params] as const
}

export function useGetChartsRowNameFormatTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowNameFormatTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowNameFormatTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.RowNameFormatTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsRowNameFormatTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.RowNameFormatTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.RowNameFormatTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsRowsIdKey(params: Parameters<typeof client.Charts.Rows>[0]) {
  return ['Charts', '/Charts/Rows/{id}', params] as const
}

export function useGetChartsRowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Rows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsRowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Rows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsRowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Charts.Rows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Rows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsRowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Rows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsSvgIdKey(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Charts', '/Charts/Svg/{id}', params, keyArgs] as const
}

export function useGetChartsSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChartsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChartsIdKey(params: Parameters<typeof client.Charts>[0]) {
  return ['Charts', '/Charts/{id}', params] as const
}

export function useGetChartsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChartsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Charts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Charts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChartsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Charts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Charts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionShapesChildObjectsIdKey(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
) {
  return ['ConnectionShapes', '/ConnectionShapes/ChildObjects/{id}', params] as const
}

export function useGetConnectionShapesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ConnectionShapes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionShapesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ConnectionShapes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionShapesDetailsIdKey(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
) {
  return ['ConnectionShapes', '/ConnectionShapes/Details/{id}', params] as const
}

export function useGetConnectionShapesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionShapesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionShapesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ConnectionShapes', '/ConnectionShapes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetConnectionShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ConnectionShapes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ConnectionShapes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConnectionShapesOpenOfficeXmlIdKey() {
  return ['ConnectionShapes', '/ConnectionShapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutConnectionShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConnectionShapesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ConnectionShapes.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConnectionShapes.OpenOfficeXml(params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectionShapesSvgIdKey(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ConnectionShapes', '/ConnectionShapes/Svg/{id}', params, keyArgs] as const
}

export function useGetConnectionShapesSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionShapesSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionShapesIdKey(params: Parameters<typeof client.ConnectionShapes>[0]) {
  return ['ConnectionShapes', '/ConnectionShapes/{id}', params] as const
}

export function useGetConnectionShapesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionShapesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ConnectionShapes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ConnectionShapes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionShapesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ConnectionShapes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ConnectionShapes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentsKey() {
  return ['Documents', '/Documents', 'POST'] as const
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Documents.post>[0]
      options?: Parameters<typeof client.Documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Documents.post>[0]
        options?: Parameters<typeof client.Documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Documents.post>[0]
            options?: Parameters<typeof client.Documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsChildObjectsIdKey(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
) {
  return ['Documents', '/Documents/ChildObjects/{id}', params] as const
}

export function useGetDocumentsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentsCloneIdKey() {
  return ['Documents', '/Documents/Clone/{id}', 'POST'] as const
}

export function usePostDocumentsCloneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Clone>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsCloneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Clone>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Documents.Clone>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Documents.Clone(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsDocumentTypeKey() {
  return ['Documents', '/Documents/DocumentType'] as const
}

export function useGetDocumentsDocumentType<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Documents.DocumentType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.DocumentType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentType<
  TError = Exclude<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Documents.DocumentType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Documents.DocumentType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Documents.DocumentType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.DocumentType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsDocumentTypeTypeIdTypeIdKey(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
) {
  return ['Documents', '/Documents/DocumentType/TypeId/{type_id}', params] as const
}

export function useGetDocumentsDocumentTypeTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Documents.DocumentType.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentTypeTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Documents.DocumentType.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsDocumentTypeIdKey(
  params: Parameters<typeof client.Documents.DocumentType>[0],
) {
  return ['Documents', '/Documents/DocumentType/{id}', params] as const
}

export function useGetDocumentsDocumentTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.DocumentType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.DocumentType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.DocumentType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.DocumentType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.DocumentType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsDownloadIdKey(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Documents', '/Documents/Download/{id}', params, keyArgs] as const
}

export function useGetDocumentsDownloadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDownloadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.Download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDownloadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents.Download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents.Download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDownloadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents.Download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents.Download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsIdKey(params: Parameters<typeof client.Documents>[0]) {
  return ['Documents', '/Documents/{id}', params] as const
}

export function useGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocumentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocumentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocumentsIdKey() {
  return ['Documents', '/Documents/{id}', 'DELETE'] as const
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.Documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.Documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsChildObjectsIdKey(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
) {
  return ['Groups', '/Groups/ChildObjects/{id}', params] as const
}

export function useGetGroupsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsDetailsIdKey(params: Parameters<typeof client.Groups.Details>[0]) {
  return ['Groups', '/Groups/Details/{id}', params] as const
}

export function useGetGroupsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetGroupsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupsOpenOfficeXmlIdKey() {
  return ['Groups', '/Groups/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutGroupsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Groups.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupsOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Groups.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Groups.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsSvgIdKey(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Groups', '/Groups/Svg/{id}', params, keyArgs] as const
}

export function useGetGroupsSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsIdKey(params: Parameters<typeof client.Groups>[0]) {
  return ['Groups', '/Groups/{id}', params] as const
}

export function useGetGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesChildObjectsIdKey(
  params: Parameters<typeof client.Images.ChildObjects>[0],
) {
  return ['Images', '/Images/ChildObjects/{id}', params] as const
}

export function useGetImagesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesDetailsIdKey(params: Parameters<typeof client.Images.Details>[0]) {
  return ['Images', '/Images/Details/{id}', params] as const
}

export function useGetImagesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutImagesGetImageIdKey() {
  return ['Images', '/Images/GetImage/{Id}', 'PUT'] as const
}

export function usePutImagesGetImageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.GetImage>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImagesGetImageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.GetImage>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Images.GetImage>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Images.GetImage(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImagesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetImagesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutImagesOpenOfficeXmlIdKey() {
  return ['Images', '/Images/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutImagesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Images.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImagesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Images.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Images.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetImagesSvgIdKey(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Images', '/Images/Svg/{id}', params, keyArgs] as const
}

export function useGetImagesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetImagesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetImagesIdKey(params: Parameters<typeof client.Images>[0]) {
  return ['Images', '/Images/{id}', params] as const
}

export function useGetImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetImagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Images>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Images>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetImagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Images>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Images(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapeTreesChildObjectsIdKey(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
) {
  return ['ShapeTrees', '/ShapeTrees/ChildObjects/{id}', params] as const
}

export function useGetShapeTreesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapeTreesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapeTreesDetailsIdKey(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
) {
  return ['ShapeTrees', '/ShapeTrees/Details/{id}', params] as const
}

export function useGetShapeTreesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapeTreesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapeTreesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetShapeTreesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapeTreesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShapeTreesOpenOfficeXmlIdKey() {
  return ['ShapeTrees', '/ShapeTrees/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutShapeTreesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShapeTreesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ShapeTrees.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ShapeTrees.OpenOfficeXml(params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShapeTreesSvgIdKey(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ShapeTrees', '/ShapeTrees/Svg/{id}', params, keyArgs] as const
}

export function useGetShapeTreesSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapeTreesSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ShapeTrees.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapeTreesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapeTreesIdKey(params: Parameters<typeof client.ShapeTrees>[0]) {
  return ['ShapeTrees', '/ShapeTrees/{id}', params] as const
}

export function useGetShapeTreesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ShapeTrees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShapeTreesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapeTreesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ShapeTrees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ShapeTrees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShapeTreesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ShapeTrees>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ShapeTrees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapesChildObjectsIdKey(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
) {
  return ['Shapes', '/Shapes/ChildObjects/{id}', params] as const
}

export function useGetShapesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapesDetailsIdKey(params: Parameters<typeof client.Shapes.Details>[0]) {
  return ['Shapes', '/Shapes/Details/{id}', params] as const
}

export function useGetShapesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShapesOpenOfficeXmlIdKey() {
  return ['Shapes', '/Shapes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutShapesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shapes.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShapesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Shapes.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Shapes.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShapesSvgIdKey(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Shapes', '/Shapes/Svg/{id}', params, keyArgs] as const
}

export function useGetShapesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShapesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShapesIdKey(params: Parameters<typeof client.Shapes>[0]) {
  return ['Shapes', '/Shapes/{id}', params] as const
}

export function useGetShapesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShapesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShapesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Shapes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shapes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShapesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shapes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shapes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedColorTransformationAttributesIdKey(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
) {
  return ['Shared', '/Shared/ColorTransformationAttributes/{id}', params] as const
}

export function useGetSharedColorTransformationAttributesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTransformationAttributesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Shared.ColorTransformationAttributes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedColorTransformationAttributesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformationAttributes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTransformationAttributesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformationAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Shared.ColorTransformationAttributes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedColorTransformationsIdKey(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
) {
  return ['Shared', '/Shared/ColorTransformations/{id}', params] as const
}

export function useGetSharedColorTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTransformationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTransformations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedColorTransformationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTransformations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTransformations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTransformationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTransformations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTransformations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedColorTypesKey() {
  return ['Shared', '/Shared/ColorTypes'] as const
}

export function useGetSharedColorTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedColorTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedColorTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.ColorTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedColorTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.ColorTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedColorTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/ColorTypes/TypeId/{type_id}', params] as const
}

export function useGetSharedColorTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedColorTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedColorTypesIdKey(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
) {
  return ['Shared', '/Shared/ColorTypes/{id}', params] as const
}

export function useGetSharedColorTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedColorTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ColorTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ColorTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedColorTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ColorTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ColorTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedDashTypesKey() {
  return ['Shared', '/Shared/DashTypes'] as const
}

export function useGetSharedDashTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.DashTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedDashTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedDashTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.DashTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedDashTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.DashTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedDashTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/DashTypes/TypeId/{type_id}', params] as const
}

export function useGetSharedDashTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedDashTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedDashTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedDashTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedDashTypesIdKey(params: Parameters<typeof client.Shared.DashTypes>[0]) {
  return ['Shared', '/Shared/DashTypes/{id}', params] as const
}

export function useGetSharedDashTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedDashTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedDashTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.DashTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.DashTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedDashTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.DashTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.DashTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedEffectAttributesIdKey(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
) {
  return ['Shared', '/Shared/EffectAttributes/{id}', params] as const
}

export function useGetSharedEffectAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectAttributesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectAttributes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedEffectAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectAttributes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectAttributes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectAttributesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectAttributes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectAttributes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedEffectTypesKey() {
  return ['Shared', '/Shared/EffectTypes'] as const
}

export function useGetSharedEffectTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedEffectTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedEffectTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.EffectTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedEffectTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.EffectTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedEffectTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/EffectTypes/TypeId/{type_id}', params] as const
}

export function useGetSharedEffectTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedEffectTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedEffectTypesIdKey(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
) {
  return ['Shared', '/Shared/EffectTypes/{id}', params] as const
}

export function useGetSharedEffectTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedEffectTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.EffectTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.EffectTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.EffectTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.EffectTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedEffectsIdKey(params: Parameters<typeof client.Shared.Effects>[0]) {
  return ['Shared', '/Shared/Effects/{id}', params] as const
}

export function useGetSharedEffectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Effects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Effects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedEffectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Effects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Effects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedEffectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Effects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Effects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedFillMapIdKey(params: Parameters<typeof client.Shared.FillMap>[0]) {
  return ['Shared', '/Shared/FillMap/{id}', params] as const
}

export function useGetSharedFillMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedFillMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedFillTypesKey() {
  return ['Shared', '/Shared/FillTypes'] as const
}

export function useGetSharedFillTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.FillTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedFillTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedFillTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.FillTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedFillTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.FillTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedFillTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/FillTypes/TypeId/{type_id}', params] as const
}

export function useGetSharedFillTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedFillTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedFillTypesIdKey(params: Parameters<typeof client.Shared.FillTypes>[0]) {
  return ['Shared', '/Shared/FillTypes/{id}', params] as const
}

export function useGetSharedFillTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedFillTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.FillTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.FillTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedFillTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.FillTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.FillTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedGradientFillsIdKey(
  params: Parameters<typeof client.Shared.GradientFills>[0],
) {
  return ['Shared', '/Shared/GradientFills/{id}', params] as const
}

export function useGetSharedGradientFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedGradientFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.GradientFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedGradientFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.GradientFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedGradientFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.GradientFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedGradientStopsIdKey(
  params: Parameters<typeof client.Shared.GradientStops>[0],
) {
  return ['Shared', '/Shared/GradientStops/{id}', params] as const
}

export function useGetSharedGradientStopsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientStops>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedGradientStopsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.GradientStops(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedGradientStopsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.GradientStops>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.GradientStops>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedGradientStopsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.GradientStops>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.GradientStops(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedImageFillsIdKey(
  params: Parameters<typeof client.Shared.ImageFills>[0],
) {
  return ['Shared', '/Shared/ImageFills/{id}', params] as const
}

export function useGetSharedImageFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ImageFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedImageFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ImageFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedImageFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.ImageFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.ImageFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedImageFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.ImageFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.ImageFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndSizesKey() {
  return ['Shared', '/Shared/LineEndSizes'] as const
}

export function useGetSharedLineEndSizes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedLineEndSizesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndSizes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.LineEndSizes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedLineEndSizesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.LineEndSizes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndSizesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
) {
  return ['Shared', '/Shared/LineEndSizes/TypeId/{type_id}', params] as const
}

export function useGetSharedLineEndSizesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndSizesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndSizesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndSizesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndSizesIdKey(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
) {
  return ['Shared', '/Shared/LineEndSizes/{id}', params] as const
}

export function useGetSharedLineEndSizesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndSizesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndSizesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndSizes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndSizes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndSizesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndSizes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndSizes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndTypesKey() {
  return ['Shared', '/Shared/LineEndTypes'] as const
}

export function useGetSharedLineEndTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedLineEndTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Shared.LineEndTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedLineEndTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Shared.LineEndTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
) {
  return ['Shared', '/Shared/LineEndTypes/TypeId/{type_id}', params] as const
}

export function useGetSharedLineEndTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLineEndTypesIdKey(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
) {
  return ['Shared', '/Shared/LineEndTypes/{id}', params] as const
}

export function useGetSharedLineEndTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLineEndTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.LineEndTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.LineEndTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLineEndTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.LineEndTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.LineEndTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedLinesIdKey(params: Parameters<typeof client.Shared.Lines>[0]) {
  return ['Shared', '/Shared/Lines/{id}', params] as const
}

export function useGetSharedLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Lines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Lines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Lines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Lines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedLinesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Lines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Lines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedParagraphIdKey(params: Parameters<typeof client.Shared.Paragraph>[0]) {
  return ['Shared', '/Shared/Paragraph/{id}', params] as const
}

export function useGetSharedParagraphId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Paragraph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedParagraphIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Paragraph(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedParagraphId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Paragraph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Paragraph>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedParagraphIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Paragraph>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Paragraph(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedSolidFillsIdKey(
  params: Parameters<typeof client.Shared.SolidFills>[0],
) {
  return ['Shared', '/Shared/SolidFills/{id}', params] as const
}

export function useGetSharedSolidFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.SolidFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedSolidFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.SolidFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedSolidFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.SolidFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.SolidFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedSolidFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.SolidFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.SolidFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedTextIdKey(params: Parameters<typeof client.Shared.Text>[0]) {
  return ['Shared', '/Shared/Text/{id}', params] as const
}

export function useGetSharedTextId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Text>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedTextIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Text(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedTextId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.Text>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.Text>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSharedTextIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.Text>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.Text(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSharedTextContainerIdKey(
  params: Parameters<typeof client.Shared.TextContainer>[0],
) {
  return ['Shared', '/Shared/TextContainer/{id}', params] as const
}

export function useGetSharedTextContainerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.TextContainer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedTextContainerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.TextContainer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSharedTextContainerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Shared.TextContainer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Shared.TextContainer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSharedTextContainerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Shared.TextContainer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Shared.TextContainer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesChildObjectsIdKey(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
) {
  return ['Slides', '/Slides/ChildObjects/{id}', params] as const
}

export function useGetSlidesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesColorMapsIdKey(params: Parameters<typeof client.Slides.ColorMaps>[0]) {
  return ['Slides', '/Slides/ColorMaps/{id}', params] as const
}

export function useGetSlidesColorMapsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesColorMapsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.ColorMaps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesColorMapsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.ColorMaps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.ColorMaps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesColorMapsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.ColorMaps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.ColorMaps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesDetailsIdKey(params: Parameters<typeof client.Slides.Details>[0]) {
  return ['Slides', '/Slides/Details/{id}', params] as const
}

export function useGetSlidesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGraphicTypesKey() {
  return ['Slides', '/Slides/GraphicTypes'] as const
}

export function useGetSlidesGraphicTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSlidesGraphicTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGraphicTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Slides.GraphicTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSlidesGraphicTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Slides.GraphicTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGraphicTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
) {
  return ['Slides', '/Slides/GraphicTypes/TypeId/{type_id}', params] as const
}

export function useGetSlidesGraphicTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGraphicTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGraphicTypesIdKey(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
) {
  return ['Slides', '/Slides/GraphicTypes/{id}', params] as const
}

export function useGetSlidesGraphicTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGraphicTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GraphicTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GraphicTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GraphicTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GraphicTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGraphicsIdKey(params: Parameters<typeof client.Slides.Graphics>[0]) {
  return ['Slides', '/Slides/Graphics/{id}', params] as const
}

export function useGetSlidesGraphicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Graphics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Graphics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGraphicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.Graphics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Graphics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGraphicsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Graphics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Graphics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGroupElementTypesKey() {
  return ['Slides', '/Slides/GroupElementTypes'] as const
}

export function useGetSlidesGroupElementTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElementTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGroupElementTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Slides.GroupElementTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Slides.GroupElementTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElementTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGroupElementTypesTypeIdTypeIdKey(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
) {
  return ['Slides', '/Slides/GroupElementTypes/TypeId/{type_id}', params] as const
}

export function useGetSlidesGroupElementTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Slides.GroupElementTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGroupElementTypesTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Slides.GroupElementTypes.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGroupElementTypesIdKey(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
) {
  return ['Slides', '/Slides/GroupElementTypes/{id}', params] as const
}

export function useGetSlidesGroupElementTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElementTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGroupElementTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElementTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElementTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElementTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElementTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesGroupElementsIdKey(
  params: Parameters<typeof client.Slides.GroupElements>[0],
) {
  return ['Slides', '/Slides/GroupElements/{id}', params] as const
}

export function useGetSlidesGroupElementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesGroupElementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.GroupElements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.GroupElements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesGroupElementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.GroupElements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.GroupElements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetSlidesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSlidesOpenOfficeXmlIdKey() {
  return ['Slides', '/Slides/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutSlidesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSlidesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Slides.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Slides.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSlidesSlideMastersIdKey(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
) {
  return ['Slides', '/Slides/SlideMasters/{id}', params] as const
}

export function useGetSlidesSlideMastersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesSlideMastersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.SlideMasters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesSlideMastersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Slides.SlideMasters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.SlideMasters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesSlideMastersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.SlideMasters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.SlideMasters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesSvgIdKey(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Slides', '/Slides/Svg/{id}', params, keyArgs] as const
}

export function useGetSlidesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSlidesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSlidesIdKey(params: Parameters<typeof client.Slides>[0]) {
  return ['Slides', '/Slides/{id}', params] as const
}

export function useGetSlidesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSlidesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSlidesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Slides>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Slides>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSlidesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Slides>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Slides(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmartArtsChildObjectsIdKey(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
) {
  return ['SmartArts', '/SmartArts/ChildObjects/{id}', params] as const
}

export function useGetSmartArtsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmartArtsChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmartArtsDetailsIdKey(
  params: Parameters<typeof client.SmartArts.Details>[0],
) {
  return ['SmartArts', '/SmartArts/Details/{id}', params] as const
}

export function useGetSmartArtsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmartArtsDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmartArtsOpenOfficeXmlIdKey(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetSmartArtsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmartArtsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmartArtsOpenOfficeXmlIdKey() {
  return ['SmartArts', '/SmartArts/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutSmartArtsOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmartArtsOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.SmartArts.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.SmartArts.OpenOfficeXml(params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmartArtsSvgIdKey(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SmartArts', '/SmartArts/Svg/{id}', params, keyArgs] as const
}

export function useGetSmartArtsSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmartArtsSvgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.SmartArts.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmartArtsSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmartArtsIdKey(params: Parameters<typeof client.SmartArts>[0]) {
  return ['SmartArts', '/SmartArts/{id}', params] as const
}

export function useGetSmartArtsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SmartArts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmartArtsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmartArtsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.SmartArts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.SmartArts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmartArtsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.SmartArts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.SmartArts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesBordersIdKey(params: Parameters<typeof client.Tables.Borders>[0]) {
  return ['Tables', '/Tables/Borders/{id}', params] as const
}

export function useGetTablesBordersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Borders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesBordersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Borders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesBordersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Borders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Borders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesBordersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Borders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Borders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesCellsIdKey(params: Parameters<typeof client.Tables.Cells>[0]) {
  return ['Tables', '/Tables/Cells/{id}', params] as const
}

export function useGetTablesCellsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Cells>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesCellsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Cells(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesCellsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Cells>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Cells>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesCellsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Cells>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Cells(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesChildObjectsIdKey(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
) {
  return ['Tables', '/Tables/ChildObjects/{id}', params] as const
}

export function useGetTablesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesColumnsIdKey(params: Parameters<typeof client.Tables.Columns>[0]) {
  return ['Tables', '/Tables/Columns/{id}', params] as const
}

export function useGetTablesColumnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Columns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesColumnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Columns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesColumnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Columns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Columns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesColumnsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Columns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Columns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesDetailsIdKey(params: Parameters<typeof client.Tables.Details>[0]) {
  return ['Tables', '/Tables/Details/{id}', params] as const
}

export function useGetTablesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetTablesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTablesOpenOfficeXmlIdKey() {
  return ['Tables', '/Tables/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutTablesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTablesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Tables.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Tables.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTablesRowsIdKey(params: Parameters<typeof client.Tables.Rows>[0]) {
  return ['Tables', '/Tables/Rows/{id}', params] as const
}

export function useGetTablesRowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Rows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTablesRowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Rows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesRowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.Rows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Rows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTablesRowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Rows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Rows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesSvgIdKey(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Tables', '/Tables/Svg/{id}', params, keyArgs] as const
}

export function useGetTablesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesTableUpdateIdKey(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
) {
  return ['Tables', '/Tables/TableUpdate/{id}', params] as const
}

export function useGetTablesTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.TableUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables.TableUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTablesTableUpdateIdKey() {
  return ['Tables', '/Tables/TableUpdate/{id}', 'PUT'] as const
}

export function usePutTablesTableUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tables.TableUpdate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTablesTableUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables.TableUpdate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Tables.TableUpdate>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Tables.TableUpdate(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTablesIdKey(params: Parameters<typeof client.Tables>[0]) {
  return ['Tables', '/Tables/{id}', params] as const
}

export function useGetTablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTablesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTablesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesBackgroundFillsIdKey(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
) {
  return ['Themes', '/Themes/BackgroundFills/{id}', params] as const
}

export function useGetThemesBackgroundFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesBackgroundFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.BackgroundFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesBackgroundFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.BackgroundFills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.BackgroundFills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesBackgroundFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.BackgroundFills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.BackgroundFills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesChildObjectsIdKey(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
) {
  return ['Themes', '/Themes/ChildObjects/{id}', params] as const
}

export function useGetThemesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesChildObjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.ChildObjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.ChildObjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesChildObjectsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.ChildObjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.ChildObjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesColorsIdKey(params: Parameters<typeof client.Themes.Colors>[0]) {
  return ['Themes', '/Themes/Colors/{id}', params] as const
}

export function useGetThemesColorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Colors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesColorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Colors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesColorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Colors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Colors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesColorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Colors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Colors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesCustomColorsIdKey(
  params: Parameters<typeof client.Themes.CustomColors>[0],
) {
  return ['Themes', '/Themes/CustomColors/{id}', params] as const
}

export function useGetThemesCustomColorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.CustomColors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesCustomColorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.CustomColors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesCustomColorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.CustomColors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.CustomColors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesCustomColorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.CustomColors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.CustomColors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesDetailsIdKey(params: Parameters<typeof client.Themes.Details>[0]) {
  return ['Themes', '/Themes/Details/{id}', params] as const
}

export function useGetThemesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesEffectMapIdKey(params: Parameters<typeof client.Themes.EffectMap>[0]) {
  return ['Themes', '/Themes/EffectMap/{id}', params] as const
}

export function useGetThemesEffectMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.EffectMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesEffectMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.EffectMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesEffectMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.EffectMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.EffectMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesEffectMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.EffectMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.EffectMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesFillsIdKey(params: Parameters<typeof client.Themes.Fills>[0]) {
  return ['Themes', '/Themes/Fills/{id}', params] as const
}

export function useGetThemesFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Fills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesFillsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Fills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesFillsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Fills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesFontsIdKey(params: Parameters<typeof client.Themes.Fonts>[0]) {
  return ['Themes', '/Themes/Fonts/{id}', params] as const
}

export function useGetThemesFontsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fonts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesFontsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Fonts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesFontsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Fonts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Fonts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesFontsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Fonts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Fonts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesIntensityKey() {
  return ['Themes', '/Themes/Intensity'] as const
}

export function useGetThemesIntensity<
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Themes.Intensity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIntensityKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesIntensity<
  TError = Exclude<Awaited<ReturnType<typeof client.Themes.Intensity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Themes.Intensity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIntensityKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Themes.Intensity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesIntensityTypeIdTypeIdKey(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
) {
  return ['Themes', '/Themes/Intensity/TypeId/{type_id}', params] as const
}

export function useGetThemesIntensityTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesIntensityTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesIntensityTypeIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity.TypeId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesIntensityTypeIdTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity.TypeId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity.TypeId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesIntensityIdKey(params: Parameters<typeof client.Themes.Intensity>[0]) {
  return ['Themes', '/Themes/Intensity/{id}', params] as const
}

export function useGetThemesIntensityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesIntensityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesIntensityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.Intensity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Intensity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesIntensityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Intensity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Intensity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesLineMapIdKey(params: Parameters<typeof client.Themes.LineMap>[0]) {
  return ['Themes', '/Themes/LineMap/{id}', params] as const
}

export function useGetThemesLineMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.LineMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesLineMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.LineMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesLineMapId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.LineMap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.LineMap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesLineMapIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.LineMap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.LineMap(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesOpenOfficeXmlIdKey(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/OpenOfficeXml/{id}', params, keyArgs] as const
}

export function useGetThemesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesOpenOfficeXmlIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.OpenOfficeXml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutThemesOpenOfficeXmlIdKey() {
  return ['Themes', '/Themes/OpenOfficeXml/{id}', 'PUT'] as const
}

export function usePutThemesOpenOfficeXmlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Themes.OpenOfficeXml>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThemesOpenOfficeXmlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Themes.OpenOfficeXml>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Themes.OpenOfficeXml(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThemesSvgIdKey(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Themes', '/Themes/Svg/{id}', params, keyArgs] as const
}

export function useGetThemesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesSvgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes.Svg>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes.Svg>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThemesSvgIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes.Svg>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes.Svg(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThemesIdKey(params: Parameters<typeof client.Themes>[0]) {
  return ['Themes', '/Themes/{id}', params] as const
}

export function useGetThemesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThemesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Themes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Themes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetThemesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Themes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Themes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
