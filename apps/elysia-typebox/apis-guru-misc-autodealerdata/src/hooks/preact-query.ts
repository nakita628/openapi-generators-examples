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

export function getDaysSupplyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysSupply.get>>['error'], null>,
>(options: Parameters<typeof client.daysSupply.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDaysSupplyQueryKey>
  >({
    queryKey: getDaysSupplyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.daysSupply.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDaysSupply<
  TData = Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysSupply.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDaysSupplyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysSupply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDaysSupplyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDaysSupply<
  TData = Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysSupply.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.daysSupply.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDaysSupplyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysSupply.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDaysSupplyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDaysToSellQueryKey(options: Parameters<typeof client.daysToSell.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['daysToSell', '/daysToSell', keyArgs] as const
}

export function getDaysToSellQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysToSell.get>>['error'], null>,
>(options: Parameters<typeof client.daysToSell.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDaysToSellQueryKey>
  >({
    queryKey: getDaysToSellQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.daysToSell.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDaysToSell<
  TData = Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysToSell.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDaysToSellQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysToSell.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDaysToSellQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDaysToSell<
  TData = Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.daysToSell.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.daysToSell.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDaysToSellQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.daysToSell.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDaysToSellQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetBrandsQueryKey(options: Parameters<typeof client.getBrands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getBrands', '/getBrands', keyArgs] as const
}

export function getGetBrandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getBrands.get>>['error'], null>,
>(options: Parameters<typeof client.getBrands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetBrandsQueryKey>
  >({
    queryKey: getGetBrandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getBrands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetBrands<
  TData = Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getBrands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getBrands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetBrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetBrands<
  TData = Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getBrands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getBrands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getBrands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetBrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetDealersQueryKey(options: Parameters<typeof client.getDealers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealers', '/getDealers', keyArgs] as const
}

export function getGetDealersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealers.get>>['error'], null>,
>(options: Parameters<typeof client.getDealers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetDealersQueryKey>
  >({
    queryKey: getGetDealersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getDealers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetDealers<
  TData = Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetDealersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetDealers<
  TData = Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetDealersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetDealersByIDQueryKey(
  options: Parameters<typeof client.getDealersByID.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealersByID', '/getDealersByID', keyArgs] as const
}

export function getGetDealersByIDQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByID.get>>['error'], null>,
>(options: Parameters<typeof client.getDealersByID.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetDealersByIDQueryKey>
  >({
    queryKey: getGetDealersByIDQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getDealersByID.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetDealersByID<
  TData = Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByID.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersByIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByID.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetDealersByIDQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetDealersByID<
  TData = Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByID.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealersByID.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersByIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByID.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetDealersByIDQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetDealersByRegionQueryKey(
  options: Parameters<typeof client.getDealersByRegion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDealersByRegion', '/getDealersByRegion', keyArgs] as const
}

export function getGetDealersByRegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getDealersByRegion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByRegion.get>>['error'], null>,
>(options: Parameters<typeof client.getDealersByRegion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getDealersByRegion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetDealersByRegionQueryKey>
  >({
    queryKey: getGetDealersByRegionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getDealersByRegion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealersByRegion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersByRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetDealersByRegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetDealersByRegion<
  TData = Extract<
    Awaited<ReturnType<typeof client.getDealersByRegion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getDealersByRegion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getDealersByRegion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDealersByRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getDealersByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetDealersByRegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetInactiveModelsQueryKey(
  options: Parameters<typeof client.getInactiveModels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getInactiveModels', '/getInactiveModels', keyArgs] as const
}

export function getGetInactiveModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getInactiveModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getInactiveModels.get>>['error'], null>,
>(options: Parameters<typeof client.getInactiveModels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getInactiveModels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetInactiveModelsQueryKey>
  >({
    queryKey: getGetInactiveModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getInactiveModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getInactiveModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetInactiveModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getInactiveModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetInactiveModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetInactiveModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.getInactiveModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getInactiveModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getInactiveModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetInactiveModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getInactiveModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetInactiveModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetModelsQueryKey(options: Parameters<typeof client.getModels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getModels', '/getModels', keyArgs] as const
}

export function getGetModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getModels.get>>['error'], null>,
>(options: Parameters<typeof client.getModels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetModelsQueryKey>
  >({
    queryKey: getGetModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetModels<
  TData = Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetModels<
  TData = Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetRegionBrandMarketShareQueryKey(
  options: Parameters<typeof client.getRegionBrandMarketShare.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegionBrandMarketShare', '/getRegionBrandMarketShare', keyArgs] as const
}

export function getGetRegionBrandMarketShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>['error'], null>,
>(options: Parameters<typeof client.getRegionBrandMarketShare.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetRegionBrandMarketShareQueryKey>
  >({
    queryKey: getGetRegionBrandMarketShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRegionBrandMarketShare.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionBrandMarketShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionBrandMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetRegionBrandMarketShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetRegionBrandMarketShare<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getRegionBrandMarketShare.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionBrandMarketShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionBrandMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetRegionBrandMarketShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetRegionMarketShareQueryKey(
  options: Parameters<typeof client.getRegionMarketShare.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegionMarketShare', '/getRegionMarketShare', keyArgs] as const
}

export function getGetRegionMarketShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionMarketShare.get>>['error'], null>,
>(options: Parameters<typeof client.getRegionMarketShare.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getRegionMarketShare.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetRegionMarketShareQueryKey>
  >({
    queryKey: getGetRegionMarketShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRegionMarketShare.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionMarketShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetRegionMarketShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetRegionMarketShare<
  TData = Extract<
    Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegionMarketShare.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getRegionMarketShare.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionMarketShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegionMarketShare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetRegionMarketShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetRegionsQueryKey(options: Parameters<typeof client.getRegions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getRegions', '/getRegions', keyArgs] as const
}

export function getGetRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegions.get>>['error'], null>,
>(options: Parameters<typeof client.getRegions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetRegionsQueryKey>
  >({
    queryKey: getGetRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getRegions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetRegions<
  TData = Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetRegions<
  TData = Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getRegions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getRegions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getRegions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetSubUserKeysQueryKey(
  options: Parameters<typeof client.getSubUserKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getSubUserKeys', '/getSubUserKeys', keyArgs] as const
}

export function getGetSubUserKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSubUserKeys.get>>['error'], null>,
>(options: Parameters<typeof client.getSubUserKeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetSubUserKeysQueryKey>
  >({
    queryKey: getGetSubUserKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getSubUserKeys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetSubUserKeys<
  TData = Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSubUserKeys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetSubUserKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getSubUserKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetSubUserKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetSubUserKeys<
  TData = Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getSubUserKeys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getSubUserKeys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetSubUserKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getSubUserKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetSubUserKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetTokenQueryKey(options: Parameters<typeof client.getToken.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getToken', '/getToken', keyArgs] as const
}

export function getGetTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.get>>['error'], null>,
>(options: Parameters<typeof client.getToken.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetTokenQueryKey>
  >({
    queryKey: getGetTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getToken.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetToken<
  TData = Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetToken<
  TData = Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getToken.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getToken.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.getToken.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.getToken.post>[0]
          options: Parameters<typeof client.getToken.post>[1]
        },
        TOnMutateResult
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

export function getListPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPrice.get>>['error'], null>,
>(options: Parameters<typeof client.listPrice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListPriceQueryKey>
  >({
    queryKey: getListPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listPrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListPrice<
  TData = Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listPrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListPrice<
  TData = Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listPrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listPrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listPrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsQueryKey(options: Parameters<typeof client.listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings', '/listings', keyArgs] as const
}

export function getListingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(options: Parameters<typeof client.listings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsQueryKey>
  >({
    queryKey: getListingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListings2QueryKey(options: Parameters<typeof client.listings2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings2', '/listings2', keyArgs] as const
}

export function getListings2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings2.get>>['error'], null>,
>(options: Parameters<typeof client.listings2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListings2QueryKey>
  >({
    queryKey: getListings2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listings2.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListings2<
  TData = Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings2.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListings2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListings2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListings2<
  TData = Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings2.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListings2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listings2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListings2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsByDateQueryKey(
  options: Parameters<typeof client.listingsByDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByDate', '/listingsByDate', keyArgs] as const
}

export function getListingsByDateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByDate.get>>['error'], null>,
>(options: Parameters<typeof client.listingsByDate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsByDateQueryKey>
  >({
    queryKey: getListingsByDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listingsByDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListingsByDate<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsByDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsByDate<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByDate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsByDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsByRegionQueryKey(
  options: Parameters<typeof client.listingsByRegion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByRegion', '/listingsByRegion', keyArgs] as const
}

export function getListingsByRegionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegion.get>>['error'], null>,
>(options: Parameters<typeof client.listingsByRegion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsByRegionQueryKey>
  >({
    queryKey: getListingsByRegionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listingsByRegion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListingsByRegion<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsByRegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsByRegion<
  TData = Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByRegion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByRegionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsByRegionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsByRegionAndDateQueryKey(
  options: Parameters<typeof client.listingsByRegionAndDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByRegionAndDate', '/listingsByRegionAndDate', keyArgs] as const
}

export function getListingsByRegionAndDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>['error'], null>,
>(options: Parameters<typeof client.listingsByRegionAndDate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsByRegionAndDateQueryKey>
  >({
    queryKey: getListingsByRegionAndDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listingsByRegionAndDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByRegionAndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegionAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsByRegionAndDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsByRegionAndDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listingsByRegionAndDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByRegionAndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByRegionAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsByRegionAndDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsByZipCodeQueryKey(
  options: Parameters<typeof client.listingsByZipCode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByZipCode', '/listingsByZipCode', keyArgs] as const
}

export function getListingsByZipCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCode.get>>['error'], null>,
>(options: Parameters<typeof client.listingsByZipCode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listingsByZipCode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsByZipCodeQueryKey>
  >({
    queryKey: getListingsByZipCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listingsByZipCode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByZipCode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByZipCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsByZipCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsByZipCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listingsByZipCode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByZipCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsByZipCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsByZipCodeAndDateQueryKey(
  options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listingsByZipCodeAndDate', '/listingsByZipCodeAndDate', keyArgs] as const
}

export function getListingsByZipCodeAndDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>['error'], null>,
>(options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsByZipCodeAndDateQueryKey>
  >({
    queryKey: getListingsByZipCodeAndDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listingsByZipCodeAndDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByZipCodeAndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingsByZipCodeAndDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsByZipCodeAndDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listingsByZipCodeAndDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsByZipCodeAndDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listingsByZipCodeAndDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingsByZipCodeAndDateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.makeSubUserKey.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.makeSubUserKey.post>[0]
          options: Parameters<typeof client.makeSubUserKey.post>[1]
        },
        TOnMutateResult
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

export function getModelYearDistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modelYearDist.get>>['error'], null>,
>(options: Parameters<typeof client.modelYearDist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelYearDistQueryKey>
  >({
    queryKey: getModelYearDistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.modelYearDist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModelYearDist<
  TData = Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modelYearDist.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelYearDistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.modelYearDist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getModelYearDistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModelYearDist<
  TData = Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modelYearDist.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.modelYearDist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelYearDistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.modelYearDist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getModelYearDistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRegionDailySalesQueryKey(
  options: Parameters<typeof client.regionDailySales.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regionDailySales', '/regionDailySales', keyArgs] as const
}

export function getRegionDailySalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionDailySales.get>>['error'], null>,
>(options: Parameters<typeof client.regionDailySales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionDailySalesQueryKey>
  >({
    queryKey: getRegionDailySalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regionDailySales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegionDailySales<
  TData = Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionDailySales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionDailySalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionDailySales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRegionDailySalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegionDailySales<
  TData = Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionDailySales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regionDailySales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionDailySalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionDailySales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRegionDailySalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRegionSalesQueryKey(options: Parameters<typeof client.regionSales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['regionSales', '/regionSales', keyArgs] as const
}

export function getRegionSalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionSales.get>>['error'], null>,
>(options: Parameters<typeof client.regionSales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionSalesQueryKey>
  >({
    queryKey: getRegionSalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regionSales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegionSales<
  TData = Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionSales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionSalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionSales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRegionSalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegionSales<
  TData = Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regionSales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regionSales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionSalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regionSales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRegionSalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.revokeSubUserKey.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.revokeSubUserKey.put>[0]
          options: Parameters<typeof client.revokeSubUserKey.put>[1]
        },
        TOnMutateResult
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

export function getSalePriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePrice.get>>['error'], null>,
>(options: Parameters<typeof client.salePrice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalePriceQueryKey>
  >({
    queryKey: getSalePriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.salePrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalePriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSalePriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.salePrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalePriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSalePriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSalePriceHistogramQueryKey(
  options: Parameters<typeof client.salePriceHistogram.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['salePriceHistogram', '/salePriceHistogram', keyArgs] as const
}

export function getSalePriceHistogramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.salePriceHistogram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePriceHistogram.get>>['error'], null>,
>(options: Parameters<typeof client.salePriceHistogram.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.salePriceHistogram.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalePriceHistogramQueryKey>
  >({
    queryKey: getSalePriceHistogramQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.salePriceHistogram.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.salePriceHistogram.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalePriceHistogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePriceHistogram.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSalePriceHistogramQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalePriceHistogram<
  TData = Extract<
    Awaited<ReturnType<typeof client.salePriceHistogram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.salePriceHistogram.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.salePriceHistogram.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalePriceHistogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.salePriceHistogram.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSalePriceHistogramQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSimilarSalePriceQueryKey(
  options: Parameters<typeof client.similarSalePrice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['similarSalePrice', '/similarSalePrice', keyArgs] as const
}

export function getSimilarSalePriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarSalePrice.get>>['error'], null>,
>(options: Parameters<typeof client.similarSalePrice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimilarSalePriceQueryKey>
  >({
    queryKey: getSimilarSalePriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.similarSalePrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSimilarSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarSalePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarSalePriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarSalePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSimilarSalePriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSimilarSalePrice<
  TData = Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarSalePrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similarSalePrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarSalePriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarSalePrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSimilarSalePriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTopModelsQueryKey(options: Parameters<typeof client.topModels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topModels', '/topModels', keyArgs] as const
}

export function getTopModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topModels.get>>['error'], null>,
>(options: Parameters<typeof client.topModels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopModelsQueryKey>
  >({
    queryKey: getTopModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.topModels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTopModels<
  TData = Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.topModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTopModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopModels<
  TData = Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topModels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topModels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.topModels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTopModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getValuationQueryKey(options: Parameters<typeof client.valuation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['valuation', '/valuation', keyArgs] as const
}

export function getValuationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.valuation.get>>['error'], null>,
>(options: Parameters<typeof client.valuation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getValuationQueryKey>
  >({
    queryKey: getValuationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.valuation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValuation<
  TData = Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.valuation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValuationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.valuation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getValuationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValuation<
  TData = Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.valuation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.valuation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValuationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.valuation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getValuationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVehicleHistoryQueryKey(
  options: Parameters<typeof client.vehicleHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicleHistory', '/vehicleHistory', keyArgs] as const
}

export function getVehicleHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleHistory.get>>['error'], null>,
>(options: Parameters<typeof client.vehicleHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVehicleHistoryQueryKey>
  >({
    queryKey: getVehicleHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vehicleHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVehicleHistory<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleHistory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehicleHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVehicleHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVehicleHistory<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleHistory.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicleHistory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehicleHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVehicleHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVehicleSeenQueryKey(options: Parameters<typeof client.vehicleSeen.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicleSeen', '/vehicleSeen', keyArgs] as const
}

export function getVehicleSeenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleSeen.get>>['error'], null>,
>(options: Parameters<typeof client.vehicleSeen.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVehicleSeenQueryKey>
  >({
    queryKey: getVehicleSeenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vehicleSeen.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVehicleSeen<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleSeen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehicleSeenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleSeen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVehicleSeenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVehicleSeen<
  TData = Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicleSeen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicleSeen.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehicleSeenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vehicleSeen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVehicleSeenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVinDecodeQueryKey(options: Parameters<typeof client.vinDecode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vinDecode', '/vinDecode', keyArgs] as const
}

export function getVinDecodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vinDecode.get>>['error'], null>,
>(options: Parameters<typeof client.vinDecode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVinDecodeQueryKey>
  >({
    queryKey: getVinDecodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vinDecode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVinDecode<
  TData = Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vinDecode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVinDecodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vinDecode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVinDecodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVinDecode<
  TData = Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vinDecode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vinDecode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVinDecodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vinDecode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVinDecodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
