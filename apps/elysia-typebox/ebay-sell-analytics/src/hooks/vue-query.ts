import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customer_service_metric>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customer_service_metric',
    '/customer_service_metric/{customer_service_metric_type}/{evaluation_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customer_service_metric>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customer_service_metric(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomerServiceMetricCustomerServiceMetricTypeEvaluationType<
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
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.customer_service_metric>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.customer_service_metric>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customer_service_metric(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSellerStandardsProfileQueryKey() {
  return ['seller_standards_profile', '/seller_standards_profile'] as const
}

export function getSellerStandardsProfileQueryOptions(
  options?: Parameters<typeof client.seller_standards_profile.get>[0],
) {
  return {
    queryKey: getSellerStandardsProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.seller_standards_profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSellerStandardsProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.seller_standards_profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.seller_standards_profile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSellerStandardsProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.seller_standards_profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSellerStandardsProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.seller_standards_profile.get({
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

export function getSellerStandardsProfileProgramCycleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.seller_standards_profile>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seller_standards_profile>>[0]>,
) {
  return [
    'seller_standards_profile',
    '/seller_standards_profile/{program}/{cycle}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSellerStandardsProfileProgramCycleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.seller_standards_profile>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seller_standards_profile>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSellerStandardsProfileProgramCycleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .seller_standards_profile(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSellerStandardsProfileProgramCycle<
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
  params: MaybeRefOrGetter<Parameters<typeof client.seller_standards_profile>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seller_standards_profile>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSellerStandardsProfileProgramCycleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.seller_standards_profile>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSellerStandardsProfileProgramCycleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .seller_standards_profile(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrafficReportQueryKey(
  options?: Parameters<typeof client.traffic_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic_report', '/traffic_report', keyArgs] as const
}

export function getTrafficReportQueryOptions(
  options?: Parameters<typeof client.traffic_report.get>[0],
) {
  return {
    queryKey: getTrafficReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traffic_report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrafficReport<
  TData = Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.traffic_report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.traffic_report.get>>, { error: null }>['data'],
          ReturnType<typeof getTrafficReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.traffic_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrafficReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traffic_report.get({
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
