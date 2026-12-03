import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-customers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-customers'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomers<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-customers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceCustomersQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-disputes']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-disputes'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputes<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-disputes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceDisputesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-info',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-info']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfo<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-locations',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-locations']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-locations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocations<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-locations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceLocationsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-orders',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.companies>['connections']>['data']['commerce-orders']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-orders'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrders<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-orders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceOrdersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-paymentMethods']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-paymentMethods'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethods<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-paymentMethods']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentMethodsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-payments']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-payments'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommercePayments<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-payments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommercePaymentsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-productCategories']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-productCategories'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategories<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-productCategories']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductCategoriesQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-products']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-products'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceProducts<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-products']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceProductsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/connections/{connectionId}/data/commerce-taxComponents',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-taxComponents']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-taxComponents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponents<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-taxComponents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTaxComponentsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryOptions<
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
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.companies>['connections']
    >['data']['commerce-transactions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .connections(params2)
        .data['commerce-transactions'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactions<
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
  params: () => Parameters<typeof client.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.companies>['connections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.companies>['connections']
      >['data']['commerce-transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCompaniesCompanyIdConnectionsConnectionIdDataCommerceTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}
