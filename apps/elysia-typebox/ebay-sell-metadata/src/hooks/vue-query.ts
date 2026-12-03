import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCountryKey() {
  return ['country'] as const
}

export function getMarketplaceKey() {
  return ['marketplace'] as const
}

export function getCountryCountryCodeSalesTaxJurisdictionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.country>[0]>,
) {
  return ['country', '/country/{countryCode}/sales_tax_jurisdiction', toValue(params)] as const
}

export function getCountryCountryCodeSalesTaxJurisdictionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.country>[0]>,
  options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0],
) {
  return {
    queryKey: computed(() => getCountryCountryCodeSalesTaxJurisdictionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .country(toValue(params))
        .sales_tax_jurisdiction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCountryCountryCodeSalesTaxJurisdiction<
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
  params: MaybeRefOrGetter<Parameters<typeof client.country>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCountryCountryCodeSalesTaxJurisdictionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.country>['sales_tax_jurisdiction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCountryCountryCodeSalesTaxJurisdictionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .country(toValue(params))
          .sales_tax_jurisdiction.get({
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

export function getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_automotive_parts_compatibility_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_automotive_parts_compatibility_policies.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_automotive_parts_compatibility_policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPoliciesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_automotive_parts_compatibility_policies.get({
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

export function getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_extended_producer_responsibility_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_extended_producer_responsibility_policies.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_extended_producer_responsibility_policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPoliciesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_extended_producer_responsibility_policies.get({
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

export function getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
) {
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_hazardous_materials_labels',
    toValue(params),
  ] as const
}

export function getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_hazardous_materials_labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetHazardousMaterialsLabels<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_hazardous_materials_labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetHazardousMaterialsLabelsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_hazardous_materials_labels.get({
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

export function getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_item_condition_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_item_condition_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetItemConditionPolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_item_condition_policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetItemConditionPoliciesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_item_condition_policies.get({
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

export function getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_listing_structure_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_listing_structure_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetListingStructurePolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_listing_structure_policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetListingStructurePoliciesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_listing_structure_policies.get({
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

export function getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_negotiated_price_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<
    ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_negotiated_price_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetNegotiatedPricePolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.marketplace>['get_negotiated_price_policies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetNegotiatedPricePoliciesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_negotiated_price_policies.get({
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

export function getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketplace',
    '/marketplace/{marketplace_id}/get_return_policies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketplaceMarketplaceIdGetReturnPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0],
) {
  return {
    queryKey: computed(() => getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .marketplace(toValue(params))
        .get_return_policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketplaceMarketplaceIdGetReturnPolicies<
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
  params: MaybeRefOrGetter<Parameters<typeof client.marketplace>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.marketplace>['get_return_policies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketplace>['get_return_policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketplaceMarketplaceIdGetReturnPoliciesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .marketplace(toValue(params))
          .get_return_policies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
