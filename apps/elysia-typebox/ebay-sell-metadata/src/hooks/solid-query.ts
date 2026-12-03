import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCountryKey() {
  return ['country'] as const
}

export function getMarketplaceKey() {
  return ['marketplace'] as const
}

export function getCountryCountryCodeSalesTaxJurisdictionQueryKey(
  params: Parameters<typeof client.country>[0],
) {
  return ['country', '/country/{countryCode}/sales_tax_jurisdiction', params] as const
}

export function getCountryCountryCodeSalesTaxJurisdictionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.country>[0],
  options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountryCountryCodeSalesTaxJurisdictionQueryKey>
  >({
    queryKey: getCountryCountryCodeSalesTaxJurisdictionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .country(params)
        .sales_tax_jurisdiction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCountryCountryCodeSalesTaxJurisdiction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.country>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountryCountryCodeSalesTaxJurisdictionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCountryCountryCodeSalesTaxJurisdictionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_automotive_parts_compatibility_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.marketplace
          >['get_automotive_parts_compatibility_policies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_automotive_parts_compatibility_policies.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.marketplace
                >['get_automotive_parts_compatibility_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_extended_producer_responsibility_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.marketplace
        >['get_extended_producer_responsibility_policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.marketplace
        >['get_extended_producer_responsibility_policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.marketplace
          >['get_extended_producer_responsibility_policies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_extended_producer_responsibility_policies.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.marketplace
        >['get_extended_producer_responsibility_policies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.marketplace
        >['get_extended_producer_responsibility_policies']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.marketplace
                >['get_extended_producer_responsibility_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey(
  params: Parameters<typeof client.marketplace>[0],
) {
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_hazardous_materials_labels',
    params,
  ] as const
}

export function getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_hazardous_materials_labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetHazardousMaterialsLabels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_item_condition_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_item_condition_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetItemConditionPolicies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_listing_structure_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_listing_structure_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetListingStructurePolicies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_negotiated_price_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_negotiated_price_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetNegotiatedPricePolicies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_return_policies',
    params,
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetReturnPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey>
  >({
    queryKey: getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .marketplace(params)
        .get_return_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketplaceMarketplaceIdGetReturnPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.marketplace>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketplaceMarketplaceIdGetReturnPoliciesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
