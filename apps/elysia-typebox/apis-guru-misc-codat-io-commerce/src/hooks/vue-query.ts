import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-customers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-customers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-customers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-customers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-customers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-customers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-customers']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-customers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-customers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-customers'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-disputes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-disputes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-disputes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-disputes'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-disputes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-disputes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-disputes']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-disputes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-disputes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-disputes'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-info',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-info']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-info']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-info']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-info']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-info']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-info'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-locations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-locations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-locations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-locations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-locations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-locations']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-locations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-locations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-locations'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-orders',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-orders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-orders'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-orders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-orders']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-orders']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-orders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-orders'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-paymentMethods']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-paymentMethods',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-paymentMethods']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-paymentMethods'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethods<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-paymentMethods']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-paymentMethods']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-paymentMethods']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-paymentMethods']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-paymentMethods']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-paymentMethods'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-payments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-payments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-payments'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommercePayments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-payments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-payments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-payments']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-payments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-payments'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-productCategories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-productCategories',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-productCategories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-productCategories'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-productCategories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-productCategories']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-productCategories']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-productCategories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-productCategories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-productCategories'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-products',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-products']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-products'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceProducts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-products']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-products']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-products']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-products']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-products'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-taxComponents',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-taxComponents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-taxComponents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-taxComponents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-taxComponents']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-taxComponents']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-taxComponents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-taxComponents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-taxComponents'].get({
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

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .connections(toValue(params2))
        .data['commerce-transactions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['connections']
        >['data']['commerce-transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['connections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-transactions']['get']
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
                  ReturnType<typeof client.companies>['connections']
                >['data']['commerce-transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .connections(toValue(params2))
          .data['commerce-transactions'].get({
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
