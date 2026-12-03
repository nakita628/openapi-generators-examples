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

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV2ReportsQueryKey(options: Parameters<typeof client.v2.reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/reports', keyArgs] as const
}

export function getV2ReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.get>>['error'], null>,
>(options: Parameters<typeof client.v2.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ReportsQueryKey>
  >({
    queryKey: getV2ReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Reports<
  TData = Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Reports<
  TData = Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ReportsMutationKey() {
  return ['v2', '/v2/reports', 'POST'] as const
}

export function getPostV2ReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.reports.post>[0]
      options?: Parameters<typeof client.v2.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Reports<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.reports.post>[0]
          options?: Parameters<typeof client.v2.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ReportsRecordsQueryKey(
  options: Parameters<typeof client.v2.reports.records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/reports/records', keyArgs] as const
}

export function getV2ReportsRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reports.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.records.get>>['error'], null>,
>(options: Parameters<typeof client.v2.reports.records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.reports.records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ReportsRecordsQueryKey>
  >({
    queryKey: getV2ReportsRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.reports.records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ReportsRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reports.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ReportsRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ReportsRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reports.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reports.records.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ReportsRecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ReportsReportIdQueryKey(params: Parameters<typeof client.v2.reports>[0]) {
  return ['v2', '/v2/reports/{report_id}', params] as const
}

export function getV2ReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ReportsReportIdQueryKey>
  >({
    queryKey: getV2ReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2ReportsReportIdMutationKey() {
  return ['v2', '/v2/reports/{report_id}', 'DELETE'] as const
}

export function getDeleteV2ReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ReportsReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.reports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.reports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.reports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ReportsReportIdMutationOptions<TError, TOnMutateResult>(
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

export function getV3MediaFileIdQueryKey(params: Parameters<typeof client.v3.media>[0]) {
  return ['v3', '/v3/media/{file_id}', params] as const
}

export function getV3MediaFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.media>[0],
  options?: Parameters<ReturnType<typeof client.v3.media>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3MediaFileIdQueryKey>
  >({
    queryKey: getV3MediaFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3MediaFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MediaFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3MediaFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3MediaFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MediaFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3MediaFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
