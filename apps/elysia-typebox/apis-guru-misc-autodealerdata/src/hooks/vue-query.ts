import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getDaysSupplyKey() {
  return ['daysSupply'] as const
}

export function getDaysToSellKey() {
  return ['daysToSell'] as const
}

export function getGetBrandsKey() {
  return ['getBrands'] as const
}

export function getGetDealersKey() {
  return ['getDealers'] as const
}

export function getGetDealersByIDKey() {
  return ['getDealersByID'] as const
}

export function getGetDealersByRegionKey() {
  return ['getDealersByRegion'] as const
}

export function getGetInactiveModelsKey() {
  return ['getInactiveModels'] as const
}

export function getGetModelsKey() {
  return ['getModels'] as const
}

export function getGetRegionBrandMarketShareKey() {
  return ['getRegionBrandMarketShare'] as const
}

export function getGetRegionMarketShareKey() {
  return ['getRegionMarketShare'] as const
}

export function getGetRegionsKey() {
  return ['getRegions'] as const
}

export function getGetSubUserKeysKey() {
  return ['getSubUserKeys'] as const
}

export function getGetTokenKey() {
  return ['getToken'] as const
}

export function getListPriceKey() {
  return ['listPrice'] as const
}

export function getListingsKey() {
  return ['listings'] as const
}

export function getListings2Key() {
  return ['listings2'] as const
}

export function getListingsByDateKey() {
  return ['listingsByDate'] as const
}

export function getListingsByRegionKey() {
  return ['listingsByRegion'] as const
}

export function getListingsByRegionAndDateKey() {
  return ['listingsByRegionAndDate'] as const
}

export function getListingsByZipCodeKey() {
  return ['listingsByZipCode'] as const
}

export function getListingsByZipCodeAndDateKey() {
  return ['listingsByZipCodeAndDate'] as const
}

export function getMakeSubUserKeyKey() {
  return ['makeSubUserKey'] as const
}

export function getModelYearDistKey() {
  return ['modelYearDist'] as const
}

export function getRegionDailySalesKey() {
  return ['regionDailySales'] as const
}

export function getRegionSalesKey() {
  return ['regionSales'] as const
}

export function getRevokeSubUserKeyKey() {
  return ['revokeSubUserKey'] as const
}

export function getSalePriceKey() {
  return ['salePrice'] as const
}

export function getSalePriceHistogramKey() {
  return ['salePriceHistogram'] as const
}

export function getSimilarSalePriceKey() {
  return ['similarSalePrice'] as const
}

export function getTopModelsKey() {
  return ['topModels'] as const
}

export function getValuationKey() {
  return ['valuation'] as const
}

export function getVehicleHistoryKey() {
  return ['vehicleHistory'] as const
}

export function getVehicleSeenKey() {
  return ['vehicleSeen'] as const
}

export function getVinDecodeKey() {
  return ['vinDecode'] as const
}

export function getDaysSupplyQueryKey(options: Parameters<typeof client.daysSupply.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['daysSupply', '/daysSupply', keyArgs] as const
}

export function getDaysSupplyQueryOptions(options: Parameters<typeof client.daysSupply.get>[0]) {
  return {
    queryKey: getDaysSupplyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.daysSupply.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDaysSupply<
  TData = Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysSupply.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
          ReturnType<typeof getDaysSupplyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysSupply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDaysSupplyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.daysSupply.get({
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

export function getDaysToSellQueryKey(options: Parameters<typeof client.daysToSell.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['daysToSell', '/daysToSell', keyArgs] as const
}

export function getDaysToSellQueryOptions(options: Parameters<typeof client.daysToSell.get>[0]) {
  return {
    queryKey: getDaysToSellQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.daysToSell.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDaysToSell<
  TData = Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysToSell.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
          ReturnType<typeof getDaysToSellQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysToSell.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDaysToSellQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.daysToSell.get({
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

export function getGetBrandsQueryKey(options: Parameters<typeof client.getBrands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getBrands', '/getBrands', keyArgs] as const
}

export function getGetBrandsQueryOptions(options: Parameters<typeof client.getBrands.get>[0]) {
  return {
    queryKey: getGetBrandsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getBrands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetBrands<
  TData = Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getBrands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
          ReturnType<typeof getGetBrandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getBrands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetBrandsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getBrands.get({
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

export function getGetDealersQueryKey(options: Parameters<typeof client.getDealers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealers', '/getDealers', keyArgs] as const
}

export function getGetDealersQueryOptions(options: Parameters<typeof client.getDealers.get>[0]) {
  return {
    queryKey: getGetDealersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getDealers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetDealers<
  TData = Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
          ReturnType<typeof getGetDealersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetDealersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getDealers.get({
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

export function getGetDealersByIDQueryKey(
  options: Parameters<typeof client.getDealersByID.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealersByID', '/getDealersByID', keyArgs] as const
}

export function getGetDealersByIDQueryOptions(
  options: Parameters<typeof client.getDealersByID.get>[0],
) {
  return {
    queryKey: getGetDealersByIDQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getDealersByID.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetDealersByID<
  TData = Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByID.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
          ReturnType<typeof getGetDealersByIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByID.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetDealersByIDQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getDealersByID.get({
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

export function getGetDealersByRegionQueryKey(
  options: Parameters<typeof client.getDealersByRegion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealersByRegion', '/getDealersByRegion', keyArgs] as const
}

export function getGetDealersByRegionQueryOptions(
  options: Parameters<typeof client.getDealersByRegion.get>[0],
) {
  return {
    queryKey: getGetDealersByRegionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getDealersByRegion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetDealersByRegion<
  TData = Extract<
    Awaited<ReturnType<typeof client.getDealersByRegion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByRegion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getDealersByRegion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getDealersByRegion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetDealersByRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetDealersByRegionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getDealersByRegion.get({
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

export function getGetInactiveModelsQueryKey(
  options: Parameters<typeof client.getInactiveModels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getInactiveModels', '/getInactiveModels', keyArgs] as const
}

export function getGetInactiveModelsQueryOptions(
  options: Parameters<typeof client.getInactiveModels.get>[0],
) {
  return {
    queryKey: getGetInactiveModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getInactiveModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetInactiveModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.getInactiveModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getInactiveModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getInactiveModels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getInactiveModels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetInactiveModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getInactiveModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetInactiveModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getInactiveModels.get({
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

export function getGetModelsQueryKey(options: Parameters<typeof client.getModels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getModels', '/getModels', keyArgs] as const
}

export function getGetModelsQueryOptions(options: Parameters<typeof client.getModels.get>[0]) {
  return {
    queryKey: getGetModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetModels<
  TData = Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
          ReturnType<typeof getGetModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getModels.get({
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

export function getGetRegionBrandMarketShareQueryKey(
  options: Parameters<typeof client.getRegionBrandMarketShare.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegionBrandMarketShare', '/getRegionBrandMarketShare', keyArgs] as const
}

export function getGetRegionBrandMarketShareQueryOptions(
  options: Parameters<typeof client.getRegionBrandMarketShare.get>[0],
) {
  return {
    queryKey: getGetRegionBrandMarketShareQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getRegionBrandMarketShare.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetRegionBrandMarketShare<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetRegionBrandMarketShareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionBrandMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetRegionBrandMarketShareQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getRegionBrandMarketShare.get({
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

export function getGetRegionMarketShareQueryKey(
  options: Parameters<typeof client.getRegionMarketShare.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegionMarketShare', '/getRegionMarketShare', keyArgs] as const
}

export function getGetRegionMarketShareQueryOptions(
  options: Parameters<typeof client.getRegionMarketShare.get>[0],
) {
  return {
    queryKey: getGetRegionMarketShareQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getRegionMarketShare.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetRegionMarketShare<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionMarketShare.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetRegionMarketShareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetRegionMarketShareQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getRegionMarketShare.get({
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

export function getGetRegionsQueryKey(options: Parameters<typeof client.getRegions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegions', '/getRegions', keyArgs] as const
}

export function getGetRegionsQueryOptions(options: Parameters<typeof client.getRegions.get>[0]) {
  return {
    queryKey: getGetRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getRegions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetRegions<
  TData = Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
          ReturnType<typeof getGetRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getRegions.get({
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

export function getGetSubUserKeysQueryKey(
  options: Parameters<typeof client.getSubUserKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSubUserKeys', '/getSubUserKeys', keyArgs] as const
}

export function getGetSubUserKeysQueryOptions(
  options: Parameters<typeof client.getSubUserKeys.get>[0],
) {
  return {
    queryKey: getGetSubUserKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getSubUserKeys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetSubUserKeys<
  TData = Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSubUserKeys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
          ReturnType<typeof getGetSubUserKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getSubUserKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetSubUserKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getSubUserKeys.get({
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

export function getGetTokenQueryKey(options: Parameters<typeof client.getToken.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getToken', '/getToken', keyArgs] as const
}

export function getGetTokenQueryOptions(options: Parameters<typeof client.getToken.get>[0]) {
  return {
    queryKey: getGetTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getToken.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetToken<
  TData = Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
          ReturnType<typeof getGetTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getToken.get({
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

export function getPostGetTokenMutationKey() {
  return ['getToken', '/getToken', 'POST'] as const
}

export function getPostGetTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.getToken.post>[0]
      options: Parameters<typeof client.getToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetToken<
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.getToken.post>[0]
            options: Parameters<typeof client.getToken.post>[1]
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
  const mutationDefaults = getPostGetTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListPriceQueryKey(options: Parameters<typeof client.listPrice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listPrice', '/listPrice', keyArgs] as const
}

export function getListPriceQueryOptions(options: Parameters<typeof client.listPrice.get>[0]) {
  return {
    queryKey: getListPriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listPrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListPrice<
  TData = Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
          ReturnType<typeof getListPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listPrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListPriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listPrice.get({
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

export function getListingsQueryKey(options: Parameters<typeof client.listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings', '/listings', keyArgs] as const
}

export function getListingsQueryOptions(options: Parameters<typeof client.listings.get>[0]) {
  return {
    queryKey: getListingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
          ReturnType<typeof getListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listings.get({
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

export function getListings2QueryKey(options: Parameters<typeof client.listings2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings2', '/listings2', keyArgs] as const
}

export function getListings2QueryOptions(options: Parameters<typeof client.listings2.get>[0]) {
  return {
    queryKey: getListings2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listings2.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListings2<
  TData = Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings2.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
          ReturnType<typeof getListings2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListings2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listings2.get({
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

export function getListingsByDateQueryKey(
  options: Parameters<typeof client.listingsByDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByDate', '/listingsByDate', keyArgs] as const
}

export function getListingsByDateQueryOptions(
  options: Parameters<typeof client.listingsByDate.get>[0],
) {
  return {
    queryKey: getListingsByDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listingsByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsByDate<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
          ReturnType<typeof getListingsByDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsByDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listingsByDate.get({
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

export function getListingsByRegionQueryKey(
  options: Parameters<typeof client.listingsByRegion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByRegion', '/listingsByRegion', keyArgs] as const
}

export function getListingsByRegionQueryOptions(
  options: Parameters<typeof client.listingsByRegion.get>[0],
) {
  return {
    queryKey: getListingsByRegionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listingsByRegion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsByRegion<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
          ReturnType<typeof getListingsByRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsByRegionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listingsByRegion.get({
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

export function getListingsByRegionAndDateQueryKey(
  options: Parameters<typeof client.listingsByRegionAndDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByRegionAndDate', '/listingsByRegionAndDate', keyArgs] as const
}

export function getListingsByRegionAndDateQueryOptions(
  options: Parameters<typeof client.listingsByRegionAndDate.get>[0],
) {
  return {
    queryKey: getListingsByRegionAndDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listingsByRegionAndDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsByRegionAndDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsByRegionAndDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegionAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsByRegionAndDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listingsByRegionAndDate.get({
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

export function getListingsByZipCodeQueryKey(
  options: Parameters<typeof client.listingsByZipCode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByZipCode', '/listingsByZipCode', keyArgs] as const
}

export function getListingsByZipCodeQueryOptions(
  options: Parameters<typeof client.listingsByZipCode.get>[0],
) {
  return {
    queryKey: getListingsByZipCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listingsByZipCode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsByZipCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listingsByZipCode.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listingsByZipCode.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsByZipCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsByZipCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listingsByZipCode.get({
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

export function getListingsByZipCodeAndDateQueryKey(
  options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByZipCodeAndDate', '/listingsByZipCodeAndDate', keyArgs] as const
}

export function getListingsByZipCodeAndDateQueryOptions(
  options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0],
) {
  return {
    queryKey: getListingsByZipCodeAndDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listingsByZipCodeAndDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsByZipCodeAndDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsByZipCodeAndDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsByZipCodeAndDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listingsByZipCodeAndDate.get({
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

export function getPostMakeSubUserKeyMutationKey() {
  return ['makeSubUserKey', '/makeSubUserKey', 'POST'] as const
}

export function getPostMakeSubUserKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.makeSubUserKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.makeSubUserKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.makeSubUserKey.post>[0]
      options: Parameters<typeof client.makeSubUserKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMakeSubUserKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.makeSubUserKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMakeSubUserKey<
  TError = Exclude<Awaited<ReturnType<typeof client.makeSubUserKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.makeSubUserKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.makeSubUserKey.post>[0]
            options: Parameters<typeof client.makeSubUserKey.post>[1]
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
  const mutationDefaults = getPostMakeSubUserKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelYearDistQueryKey(options: Parameters<typeof client.modelYearDist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['modelYearDist', '/modelYearDist', keyArgs] as const
}

export function getModelYearDistQueryOptions(
  options: Parameters<typeof client.modelYearDist.get>[0],
) {
  return {
    queryKey: getModelYearDistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.modelYearDist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModelYearDist<
  TData = Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modelYearDist.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
          ReturnType<typeof getModelYearDistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.modelYearDist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModelYearDistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.modelYearDist.get({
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

export function getRegionDailySalesQueryKey(
  options: Parameters<typeof client.regionDailySales.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regionDailySales', '/regionDailySales', keyArgs] as const
}

export function getRegionDailySalesQueryOptions(
  options: Parameters<typeof client.regionDailySales.get>[0],
) {
  return {
    queryKey: getRegionDailySalesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regionDailySales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegionDailySales<
  TData = Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionDailySales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionDailySalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionDailySales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionDailySalesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regionDailySales.get({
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

export function getRegionSalesQueryKey(options: Parameters<typeof client.regionSales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regionSales', '/regionSales', keyArgs] as const
}

export function getRegionSalesQueryOptions(options: Parameters<typeof client.regionSales.get>[0]) {
  return {
    queryKey: getRegionSalesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regionSales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegionSales<
  TData = Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionSales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionSalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionSales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionSalesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regionSales.get({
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

export function getPutRevokeSubUserKeyMutationKey() {
  return ['revokeSubUserKey', '/revokeSubUserKey', 'PUT'] as const
}

export function getPutRevokeSubUserKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.revokeSubUserKey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.revokeSubUserKey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.revokeSubUserKey.put>[0]
      options: Parameters<typeof client.revokeSubUserKey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRevokeSubUserKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.revokeSubUserKey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRevokeSubUserKey<
  TError = Exclude<Awaited<ReturnType<typeof client.revokeSubUserKey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.revokeSubUserKey.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.revokeSubUserKey.put>[0]
            options: Parameters<typeof client.revokeSubUserKey.put>[1]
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
  const mutationDefaults = getPutRevokeSubUserKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSalePriceQueryKey(options: Parameters<typeof client.salePrice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['salePrice', '/salePrice', keyArgs] as const
}

export function getSalePriceQueryOptions(options: Parameters<typeof client.salePrice.get>[0]) {
  return {
    queryKey: getSalePriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.salePrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
          ReturnType<typeof getSalePriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalePriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.salePrice.get({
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

export function getSalePriceHistogramQueryKey(
  options: Parameters<typeof client.salePriceHistogram.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['salePriceHistogram', '/salePriceHistogram', keyArgs] as const
}

export function getSalePriceHistogramQueryOptions(
  options: Parameters<typeof client.salePriceHistogram.get>[0],
) {
  return {
    queryKey: getSalePriceHistogramQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.salePriceHistogram.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalePriceHistogram<
  TData = Extract<
    Awaited<ReturnType<typeof client.salePriceHistogram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePriceHistogram.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.salePriceHistogram.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.salePriceHistogram.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalePriceHistogramQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePriceHistogram.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalePriceHistogramQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.salePriceHistogram.get({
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

export function getSimilarSalePriceQueryKey(
  options: Parameters<typeof client.similarSalePrice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['similarSalePrice', '/similarSalePrice', keyArgs] as const
}

export function getSimilarSalePriceQueryOptions(
  options: Parameters<typeof client.similarSalePrice.get>[0],
) {
  return {
    queryKey: getSimilarSalePriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.similarSalePrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimilarSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarSalePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
          ReturnType<typeof getSimilarSalePriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarSalePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimilarSalePriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.similarSalePrice.get({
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

export function getTopModelsQueryKey(options: Parameters<typeof client.topModels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topModels', '/topModels', keyArgs] as const
}

export function getTopModelsQueryOptions(options: Parameters<typeof client.topModels.get>[0]) {
  return {
    queryKey: getTopModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.topModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopModels<
  TData = Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
          ReturnType<typeof getTopModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.topModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.topModels.get({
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

export function getValuationQueryKey(options: Parameters<typeof client.valuation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['valuation', '/valuation', keyArgs] as const
}

export function getValuationQueryOptions(options: Parameters<typeof client.valuation.get>[0]) {
  return {
    queryKey: getValuationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.valuation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useValuation<
  TData = Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.valuation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
          ReturnType<typeof getValuationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.valuation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getValuationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.valuation.get({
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

export function getVehicleHistoryQueryKey(
  options: Parameters<typeof client.vehicleHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicleHistory', '/vehicleHistory', keyArgs] as const
}

export function getVehicleHistoryQueryOptions(
  options: Parameters<typeof client.vehicleHistory.get>[0],
) {
  return {
    queryKey: getVehicleHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vehicleHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVehicleHistory<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleHistory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
          ReturnType<typeof getVehicleHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVehicleHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vehicleHistory.get({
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

export function getVehicleSeenQueryKey(options: Parameters<typeof client.vehicleSeen.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicleSeen', '/vehicleSeen', keyArgs] as const
}

export function getVehicleSeenQueryOptions(options: Parameters<typeof client.vehicleSeen.get>[0]) {
  return {
    queryKey: getVehicleSeenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vehicleSeen.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVehicleSeen<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleSeen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
          ReturnType<typeof getVehicleSeenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleSeen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVehicleSeenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vehicleSeen.get({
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

export function getVinDecodeQueryKey(options: Parameters<typeof client.vinDecode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vinDecode', '/vinDecode', keyArgs] as const
}

export function getVinDecodeQueryOptions(options: Parameters<typeof client.vinDecode.get>[0]) {
  return {
    queryKey: getVinDecodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vinDecode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVinDecode<
  TData = Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vinDecode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
          ReturnType<typeof getVinDecodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vinDecode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVinDecodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vinDecode.get({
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
