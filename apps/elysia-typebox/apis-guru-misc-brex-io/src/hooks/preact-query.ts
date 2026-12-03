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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CompanyAnnouncementIdQueryKey(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
) {
  return ['api', '/api/v1/company/announcement/{id}', params] as const
}

export function getApiV1CompanyAnnouncementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyAnnouncementIdQueryKey>
  >({
    queryKey: getApiV1CompanyAnnouncementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company
        .announcement(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyAnnouncementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyAnnouncementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyAnnouncementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyAnnouncementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.announcement>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyAnnouncementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyAnnouncementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyDeepsearchIsinMutationKey() {
  return ['api', '/api/v1/company/deepsearch/isin', 'POST'] as const
}

export function getPostApiV1CompanyDeepsearchIsinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
      options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyDeepsearchIsinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.deepsearch.isin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyDeepsearchIsin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
          options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanyDeepsearchIsinMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyDeepsearchLeiNumberQueryKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/deepsearch/lei/{number}', params, keyArgs] as const
}

export function getApiV1CompanyDeepsearchLeiNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyDeepsearchLeiNumberQueryKey>
  >({
    queryKey: getApiV1CompanyDeepsearchLeiNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .lei(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyDeepsearchLeiNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchLeiNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyDeepsearchLeiNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyDeepsearchLeiNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.lei>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchLeiNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyDeepsearchLeiNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyDeepsearchNameCountryNameQueryKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
) {
  return ['api', '/api/v1/company/deepsearch/name/{country}/{name}', params, params2] as const
}

export function getApiV1CompanyDeepsearchNameCountryNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyDeepsearchNameCountryNameQueryKey>
  >({
    queryKey: getApiV1CompanyDeepsearchNameCountryNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .name(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyDeepsearchNameCountryName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchNameCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyDeepsearchNameCountryNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyDeepsearchNameCountryName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchNameCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyDeepsearchNameCountryNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyDeepsearchNumberCountryNumberQueryKey(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
) {
  return ['api', '/api/v1/company/deepsearch/number/{country}/{number}', params, params2] as const
}

export function getApiV1CompanyDeepsearchNumberCountryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyDeepsearchNumberCountryNumberQueryKey>
  >({
    queryKey: getApiV1CompanyDeepsearchNumberCountryNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .number(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyDeepsearchNumberCountryNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchNumberCountryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyDeepsearchNumberCountryNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyDeepsearchNumberCountryNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.deepsearch.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyDeepsearchNumberCountryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyDeepsearchNumberCountryNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyMonitoringChangeTypesQueryKey() {
  return ['api', '/api/v1/company/monitoring/changeTypes'] as const
}

export function getApiV1CompanyMonitoringChangeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyMonitoringChangeTypesQueryKey>
  >({
    queryKey: getApiV1CompanyMonitoringChangeTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.monitoring.changeTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyMonitoringChangeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringChangeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyMonitoringChangeTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyMonitoringChangeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringChangeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyMonitoringChangeTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyMonitoringListQueryKey() {
  return ['api', '/api/v1/company/monitoring/list'] as const
}

export function getApiV1CompanyMonitoringListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyMonitoringListQueryKey>
  >({
    queryKey: getApiV1CompanyMonitoringListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.monitoring.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyMonitoringList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1CompanyMonitoringListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyMonitoringList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1CompanyMonitoringListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CompanyMonitoringListIdQueryKey(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
) {
  return ['api', '/api/v1/company/monitoring/list/{id}', params] as const
}

export function getApiV1CompanyMonitoringListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyMonitoringListIdQueryKey>
  >({
    queryKey: getApiV1CompanyMonitoringListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.monitoring
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyMonitoringListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyMonitoringListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyMonitoringListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.list>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyMonitoringListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyMonitoringListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyMonitoringRegisterIdMutationKey() {
  return ['api', '/api/v1/company/monitoring/register/{id}', 'POST'] as const
}

export function getPostApiV1CompanyMonitoringRegisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.company.monitoring.register>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyMonitoringRegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.monitoring
        .register(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyMonitoringRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.register>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.company.monitoring.register>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanyMonitoringRegisterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyMonitoringUnregisterIdMutationKey() {
  return ['api', '/api/v1/company/monitoring/unregister/{id}', 'POST'] as const
}

export function getPostApiV1CompanyMonitoringUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.company.monitoring.unregister>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyMonitoringUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.monitoring
        .unregister(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyMonitoringUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.company.monitoring.unregister>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanyMonitoringUnregisterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyNotificationListQueryKey() {
  return ['api', '/api/v1/company/notification/list'] as const
}

export function getApiV1CompanyNotificationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyNotificationListQueryKey>
  >({
    queryKey: getApiV1CompanyNotificationListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.notification.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyNotificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyNotificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyNotificationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyNotificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyNotificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyNotificationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyNotificationListIdQueryKey(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
) {
  return ['api', '/api/v1/company/notification/list/{id}', params] as const
}

export function getApiV1CompanyNotificationListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyNotificationListIdQueryKey>
  >({
    queryKey: getApiV1CompanyNotificationListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.notification
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyNotificationListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyNotificationListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyNotificationListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyNotificationListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.notification.list>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyNotificationListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyNotificationListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyNotificationRegisterIdMutationKey() {
  return ['api', '/api/v1/company/notification/register/{id}', 'POST'] as const
}

export function getPostApiV1CompanyNotificationRegisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.company.notification.register>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.notification.register>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.notification.register>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyNotificationRegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.notification
        .register(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyNotificationRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.company.notification.register>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.company.notification.register>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.company.notification.register>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanyNotificationRegisterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyNotificationUnregisterIdMutationKey() {
  return ['api', '/api/v1/company/notification/unregister/{id}', 'POST'] as const
}

export function getPostApiV1CompanyNotificationUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.company.notification.unregister>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.notification.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyNotificationUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.notification
        .unregister(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyNotificationUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.company.notification.unregister>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.company.notification.unregister>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.company.notification.unregister>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanyNotificationUnregisterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanySearchNameCountryNameQueryKey(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/search/name/{country}/{name}', params, params2, keyArgs] as const
}

export function getApiV1CompanySearchNameCountryNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanySearchNameCountryNameQueryKey>
  >({
    queryKey: getApiV1CompanySearchNameCountryNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.search
        .name(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanySearchNameCountryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchNameCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanySearchNameCountryNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanySearchNameCountryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.name>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchNameCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanySearchNameCountryNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanySearchNumberCountryNumberQueryKey(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/search/number/{country}/{number}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1CompanySearchNumberCountryNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanySearchNumberCountryNumberQueryKey>
  >({
    queryKey: getApiV1CompanySearchNumberCountryNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company.search
        .number(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanySearchNumberCountryNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchNumberCountryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanySearchNumberCountryNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanySearchNumberCountryNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search.number>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchNumberCountryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanySearchNumberCountryNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1CompanySearchCountryMutationKey() {
  return ['api', '/api/v1/company/search/{country}', 'POST'] as const
}

export function getPostApiV1CompanySearchCountryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.company.search>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanySearchCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.search(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanySearchCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CompanySearchCountryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyIdAnnouncementsQueryKey(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/announcements', params, keyArgs] as const
}

export function getApiV1CompanyIdAnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyIdAnnouncementsQueryKey>
  >({
    queryKey: getApiV1CompanyIdAnnouncementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .company(params)
        .announcements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyIdAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyIdAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyIdAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyIdAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyIdSuperCountryQueryKey(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/super/{country}', params, params2, keyArgs] as const
}

export function getApiV1CompanyIdSuperCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyIdSuperCountryQueryKey>
  >({
    queryKey: getApiV1CompanyIdSuperCountryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .company(params)
        .super(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyIdSuperCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdSuperCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyIdSuperCountryQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyIdSuperCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>['super']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdSuperCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyIdSuperCountryQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyIdDatasetQueryKey(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/{dataset}', params, params2, keyArgs] as const
}

export function getApiV1CompanyIdDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyIdDatasetQueryKey>
  >({
    queryKey: getApiV1CompanyIdDatasetQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .company(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyIdDatasetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.company>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyIdDatasetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EinVerificationBasicCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/basic-check', keyArgs] as const
}

export function getApiV1EinVerificationBasicCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EinVerificationBasicCheckQueryKey>
  >({
    queryKey: getApiV1EinVerificationBasicCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['ein-verification']['basic-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationBasicCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EinVerificationBasicCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationBasicCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EinVerificationBasicCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EinVerificationComprehensiveCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/comprehensive-check', keyArgs] as const
}

export function getApiV1EinVerificationComprehensiveCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EinVerificationComprehensiveCheckQueryKey>
  >({
    queryKey: getApiV1EinVerificationComprehensiveCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['ein-verification']['comprehensive-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationComprehensiveCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EinVerificationComprehensiveCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationComprehensiveCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EinVerificationComprehensiveCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EinVerificationLookupQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/lookup', keyArgs] as const
}

export function getApiV1EinVerificationLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EinVerificationLookupQueryKey>
  >({
    queryKey: getApiV1EinVerificationLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['ein-verification'].lookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EinVerificationLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1EinVerificationLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1EinVerificationLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EinVerificationLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1EinVerificationLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1IbanVerificationCheckIbanMutationKey() {
  return ['api', '/api/v1/iban-verification/check-iban', 'POST'] as const
}

export function getPostApiV1IbanVerificationCheckIbanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IbanVerificationCheckIbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['iban-verification']['check-iban'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IbanVerificationCheckIban<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IbanVerificationCheckIbanMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1IbanVerificationComprehensiveCheckIbanMutationKey() {
  return ['api', '/api/v1/iban-verification/comprehensive-check-iban', 'POST'] as const
}

export function getPostApiV1IbanVerificationComprehensiveCheckIbanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IbanVerificationComprehensiveCheckIbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['iban-verification'][
        'comprehensive-check-iban'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IbanVerificationComprehensiveCheckIban<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1IbanVerificationComprehensiveCheckIbanMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NifVerificationBasicCheckCountryMutationKey() {
  return ['api', '/api/v1/nif-verification/basic-check/{country}', 'POST'] as const
}

export function getPostApiV1NifVerificationBasicCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['nif-verification']['basic-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NifVerificationBasicCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['nif-verification']
        ['basic-check'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NifVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['nif-verification']['basic-check']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NifVerificationBasicCheckCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NifVerificationComprehensiveCheckCountryMutationKey() {
  return ['api', '/api/v1/nif-verification/comprehensive-check/{country}', 'POST'] as const
}

export function getPostApiV1NifVerificationComprehensiveCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['nif-verification']['comprehensive-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NifVerificationComprehensiveCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['nif-verification']
        ['comprehensive-check'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NifVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['nif-verification']['comprehensive-check']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1NifVerificationComprehensiveCheckCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PepsanctionMonitorListQueryKey() {
  return ['api', '/api/v1/pepsanction/monitor/list'] as const
}

export function getApiV1PepsanctionMonitorListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PepsanctionMonitorListQueryKey>
  >({
    queryKey: getApiV1PepsanctionMonitorListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.pepsanction.monitor.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PepsanctionMonitorList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PepsanctionMonitorListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PepsanctionMonitorListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PepsanctionMonitorList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PepsanctionMonitorListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PepsanctionMonitorListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1PepsanctionMonitorUnregisterIdMutationKey() {
  return ['api', '/api/v1/pepsanction/monitor/unregister/{id}', 'POST'] as const
}

export function getPostApiV1PepsanctionMonitorUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.pepsanction.monitor.unregister>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionMonitorUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction.monitor
        .unregister(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionMonitorUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.pepsanction.monitor.unregister>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PepsanctionMonitorUnregisterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PepsanctionMonitorUpdateIdMutationKey() {
  return ['api', '/api/v1/pepsanction/monitor/update/{id}', 'POST'] as const
}

export function getPostApiV1PepsanctionMonitorUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.pepsanction.monitor.update>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionMonitorUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction.monitor
        .update(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionMonitorUpdateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.pepsanction.monitor.update>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PepsanctionMonitorUpdateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PepsanctionOrderTypeSearchMutationKey() {
  return ['api', '/api/v1/pepsanction/order/{type}/{search}', 'POST'] as const
}

export function getPostApiV1PepsanctionOrderTypeSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.pepsanction.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.pepsanction.order>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionOrderTypeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction
        .order(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionOrderTypeSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.pepsanction.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.pepsanction.order>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PepsanctionOrderTypeSearchMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PepsanctionRetrieveIdQueryKey(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
) {
  return ['api', '/api/v1/pepsanction/retrieve/{id}', params] as const
}

export function getApiV1PepsanctionRetrieveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PepsanctionRetrieveIdQueryKey>
  >({
    queryKey: getApiV1PepsanctionRetrieveIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.pepsanction
        .retrieve(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PepsanctionRetrieveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PepsanctionRetrieveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PepsanctionRetrieveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PepsanctionRetrieveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.pepsanction.retrieve>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PepsanctionRetrieveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PepsanctionRetrieveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProductAvailabilitySkuSubjectIdQueryKey(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
) {
  return ['api', '/api/v1/product/availability/{sku}/{subjectId}', params, params2] as const
}

export function getApiV1ProductAvailabilitySkuSubjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductAvailabilitySkuSubjectIdQueryKey>
  >({
    queryKey: getApiV1ProductAvailabilitySkuSubjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.product
        .availability(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductAvailabilitySkuSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductAvailabilitySkuSubjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductAvailabilitySkuSubjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductAvailabilitySkuSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.availability>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.availability>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductAvailabilitySkuSubjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductAvailabilitySkuSubjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProductCatalogCountryQueryKey(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
) {
  return ['api', '/api/v1/product/catalog/{country}', params] as const
}

export function getApiV1ProductCatalogCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductCatalogCountryQueryKey>
  >({
    queryKey: getApiV1ProductCatalogCountryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.product
        .catalog(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductCatalogCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductCatalogCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductCatalogCountryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductCatalogCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.catalog>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductCatalogCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductCatalogCountryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProductNotifierNotifierIdQueryKey(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
) {
  return ['api', '/api/v1/product/notifier/{notifierId}', params] as const
}

export function getApiV1ProductNotifierNotifierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductNotifierNotifierIdQueryKey>
  >({
    queryKey: getApiV1ProductNotifierNotifierIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.product
        .notifier(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductNotifierNotifierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductNotifierNotifierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductNotifierNotifierIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductNotifierNotifierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductNotifierNotifierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductNotifierNotifierIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ProductNotifierOrderIdTypeUriMutationKey() {
  return ['api', '/api/v1/product/notifier/{orderId}/{type}/{uri}', 'POST'] as const
}

export function getPostApiV1ProductNotifierOrderIdTypeUriMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.notifier>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductNotifierOrderIdTypeUriMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .notifier(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductNotifierOrderIdTypeUri<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.notifier>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.notifier>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductNotifierOrderIdTypeUriMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductOrderConciergeMutationKey() {
  return ['api', '/api/v1/product/order/concierge', 'POST'] as const
}

export function getPostApiV1ProductOrderConciergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderConciergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product.order.concierge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderConcierge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
          options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductOrderConciergeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductOrderUboMutationKey() {
  return ['api', '/api/v1/product/order/ubo', 'POST'] as const
}

export function getPostApiV1ProductOrderUboMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderUboMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product.order.ubo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderUbo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
          options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductOrderUboMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductOrderSkuOptionSubjectIdMutationKey() {
  return ['api', '/api/v1/product/order/{sku}/{option}/{subjectId}', 'POST'] as const
}

export function getPostApiV1ProductOrderSkuOptionSubjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderSkuOptionSubjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .order(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderSkuOptionSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductOrderSkuOptionSubjectIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductOrderSkuSubjectIdMutationKey() {
  return ['api', '/api/v1/product/order/{sku}/{subjectId}', 'POST'] as const
}

export function getPostApiV1ProductOrderSkuSubjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderSkuSubjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product.order(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderSkuSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.order>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.order>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductOrderSkuSubjectIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProductSearchSubjectIdQueryKey(
  params: Parameters<typeof client.api.v1.product.search>[0],
) {
  return ['api', '/api/v1/product/search/{subjectId}', params] as const
}

export function getApiV1ProductSearchSubjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductSearchSubjectIdQueryKey>
  >({
    queryKey: getApiV1ProductSearchSubjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.product
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductSearchSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductSearchSubjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductSearchSubjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductSearchSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductSearchSubjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductSearchSubjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProductStatusOrderIdQueryKey(
  params: Parameters<typeof client.api.v1.product.status>[0],
) {
  return ['api', '/api/v1/product/status/{orderId}', params] as const
}

export function getApiV1ProductStatusOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.status>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductStatusOrderIdQueryKey>
  >({
    queryKey: getApiV1ProductStatusOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.product
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductStatusOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductStatusOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductStatusOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductStatusOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductStatusOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductStatusOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ProductUpdateActionOrderIdMutationKey() {
  return ['api', '/api/v1/product/update/{action}/{orderId}', 'POST'] as const
}

export function getPostApiV1ProductUpdateActionOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.update>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.update>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductUpdateActionOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .update(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductUpdateActionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.product.update>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.product.update>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ProductUpdateActionOrderIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProductOrderIdQueryKey(
  params: Parameters<typeof client.api.v1.product>[0],
) {
  return ['api', '/api/v1/product/{orderId}', params] as const
}

export function getApiV1ProductOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProductOrderIdQueryKey>
  >({
    queryKey: getApiV1ProductOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .product(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ProductOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ProductOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProductOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.product>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProductOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProductOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SystemCountriesQueryKey() {
  return ['api', '/api/v1/system/countries'] as const
}

export function getApiV1SystemCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemCountriesQueryKey>
  >({
    queryKey: getApiV1SystemCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SystemCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SystemCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SystemCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SystemCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SystemHealthQueryKey() {
  return ['api', '/api/v1/system/health'] as const
}

export function getApiV1SystemHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemHealthQueryKey>
  >({
    queryKey: getApiV1SystemHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SystemHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SystemHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SystemHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SystemHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SystemPricelistQueryKey() {
  return ['api', '/api/v1/system/pricelist'] as const
}

export function getApiV1SystemPricelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemPricelistQueryKey>
  >({
    queryKey: getApiV1SystemPricelistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.pricelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SystemPricelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemPricelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SystemPricelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SystemPricelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SystemPricelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SystemPricelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TinVerificationBasicCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/basic-check', keyArgs] as const
}

export function getApiV1TinVerificationBasicCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TinVerificationBasicCheckQueryKey>
  >({
    queryKey: getApiV1TinVerificationBasicCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['tin-verification']['basic-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationBasicCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1TinVerificationBasicCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationBasicCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1TinVerificationBasicCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1TinVerificationComprehensiveCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/comprehensive-check', keyArgs] as const
}

export function getApiV1TinVerificationComprehensiveCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TinVerificationComprehensiveCheckQueryKey>
  >({
    queryKey: getApiV1TinVerificationComprehensiveCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['tin-verification']['comprehensive-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationComprehensiveCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1TinVerificationComprehensiveCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationComprehensiveCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1TinVerificationComprehensiveCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1TinVerificationNameLookupQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/name-lookup', keyArgs] as const
}

export function getApiV1TinVerificationNameLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TinVerificationNameLookupQueryKey>
  >({
    queryKey: getApiV1TinVerificationNameLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['tin-verification']['name-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TinVerificationNameLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationNameLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1TinVerificationNameLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TinVerificationNameLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TinVerificationNameLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1TinVerificationNameLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VatVerificationBasicCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/basic-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationBasicCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['vat-verification']['basic-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationBasicCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['basic-check'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['basic-check']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VatVerificationBasicCheckCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VatVerificationComprehensiveCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/comprehensive-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationComprehensiveCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['vat-verification']['comprehensive-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationComprehensiveCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['comprehensive-check'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['comprehensive-check']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VatVerificationComprehensiveCheckCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VatVerificationLeveltwoCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/leveltwo-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationLeveltwoCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['vat-verification']['leveltwo-check']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationLeveltwoCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['leveltwo-check'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationLeveltwoCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['leveltwo-check']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VatVerificationLeveltwoCheckCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VatVerificationLookupCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/lookup/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationLookupCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['vat-verification']['lookup']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationLookupCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        .lookup(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationLookupCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['vat-verification']['lookup']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VatVerificationLookupCountryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
