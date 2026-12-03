import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getCountryKey() {
  return ['country'] as const
}

export function getMarketplaceKey() {
  return ['marketplace'] as const
}

export function getGetCountryCountryCodeSalesTaxJurisdictionKey(
  params: Parameters<typeof client.country>[0],
) {
  return ['country', '/country/{countryCode}/sales_tax_jurisdiction', params] as const
}

export function useGetCountryCountryCodeSalesTaxJurisdiction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.country>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCountryCountryCodeSalesTaxJurisdictionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .country(params)
          .sales_tax_jurisdiction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCountryCountryCodeSalesTaxJurisdiction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.country>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCountryCountryCodeSalesTaxJurisdictionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .country(params)
          .sales_tax_jurisdiction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_automotive_parts_compatibility_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_automotive_parts_compatibility_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_extended_producer_responsibility_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_extended_producer_responsibility_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetHazardousMaterialsLabelsKey(
  params: Parameters<typeof client.marketplace>[0],
) {
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_hazardous_materials_labels',
    params,
  ] as const
}

export function useGetMarketplaceMarketplaceIdGetHazardousMaterialsLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetHazardousMaterialsLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_hazardous_materials_labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetHazardousMaterialsLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetHazardousMaterialsLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_hazardous_materials_labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetItemConditionPoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetItemConditionPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetItemConditionPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_item_condition_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetItemConditionPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetItemConditionPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_item_condition_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetListingStructurePoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetListingStructurePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetListingStructurePoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_listing_structure_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetListingStructurePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetListingStructurePoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_listing_structure_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetNegotiatedPricePoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetNegotiatedPricePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetNegotiatedPricePoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_negotiated_price_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetNegotiatedPricePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetNegotiatedPricePoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_negotiated_price_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketplaceMarketplaceIdGetReturnPoliciesKey(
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

export function useGetMarketplaceMarketplaceIdGetReturnPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetReturnPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_return_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketplaceMarketplaceIdGetReturnPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketplace>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketplaceMarketplaceIdGetReturnPoliciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .marketplace(params)
          .get_return_policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
