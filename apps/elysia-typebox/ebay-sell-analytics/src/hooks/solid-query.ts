import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCustomerServiceMetricKey() {
  return ['customer_service_metric'] as const
}

export function getSellerStandardsProfileKey() {
  return ['seller_standards_profile'] as const
}

export function getTrafficReportKey() {
  return ['traffic_report'] as const
}

export function getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey(
  params: Parameters<typeof client.customer_service_metric>[0],
  params2: Parameters<ReturnType<typeof client.customer_service_metric>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customer_service_metric',
    '/customer_service_metric/{customer_service_metric_type}/{evaluation_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customer_service_metric>[0],
  params2: Parameters<ReturnType<typeof client.customer_service_metric>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey>
  >({
    queryKey: getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customer_service_metric(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomerServiceMetricCustomerServiceMetricTypeEvaluationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.customer_service_metric>[0],
  params2: () => Parameters<ReturnType<typeof client.customer_service_metric>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSellerStandardsProfileQueryKey() {
  return ['seller_standards_profile', '/seller_standards_profile'] as const
}

export function getSellerStandardsProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seller_standards_profile.get>>['error'], null>,
>(options?: Parameters<typeof client.seller_standards_profile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerStandardsProfileQueryKey>
  >({
    queryKey: getSellerStandardsProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.seller_standards_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSellerStandardsProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seller_standards_profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerStandardsProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seller_standards_profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSellerStandardsProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSellerStandardsProfileProgramCycleQueryKey(
  params: Parameters<typeof client.seller_standards_profile>[0],
  params2: Parameters<ReturnType<typeof client.seller_standards_profile>>[0],
) {
  return [
    'seller_standards_profile',
    '/seller_standards_profile/{program}/{cycle}',
    params,
    params2,
  ] as const
}

export function getSellerStandardsProfileProgramCycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.seller_standards_profile>[0],
  params2: Parameters<ReturnType<typeof client.seller_standards_profile>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerStandardsProfileProgramCycleQueryKey>
  >({
    queryKey: getSellerStandardsProfileProgramCycleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .seller_standards_profile(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSellerStandardsProfileProgramCycle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.seller_standards_profile>[0],
  params2: () => Parameters<ReturnType<typeof client.seller_standards_profile>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerStandardsProfileProgramCycleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSellerStandardsProfileProgramCycleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTrafficReportQueryKey(
  options?: Parameters<typeof client.traffic_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic_report', '/traffic_report', keyArgs] as const
}

export function getTrafficReportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.traffic_report.get>>['error'], null>,
>(options?: Parameters<typeof client.traffic_report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficReportQueryKey>
  >({
    queryKey: getTrafficReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.traffic_report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrafficReport<
  TData = Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.traffic_report.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTrafficReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.traffic_report.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrafficReportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
