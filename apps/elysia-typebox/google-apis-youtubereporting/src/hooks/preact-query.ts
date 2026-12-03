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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1JobsQueryKey(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs', keyArgs] as const
}

export function getV1JobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsQueryKey>
  >({
    queryKey: getV1JobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1JobsMutationKey() {
  return ['v1', '/v1/jobs', 'POST'] as const
}

export function getPostV1JobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jobs.post>[0]
      options?: Parameters<typeof client.v1.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.jobs.post>[0]
          options?: Parameters<typeof client.v1.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JobsJobIdQueryKey(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/{jobId}', params, keyArgs] as const
}

export function getV1JobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsJobIdQueryKey>
  >({
    queryKey: getV1JobsJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1JobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1JobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{jobId}', 'DELETE'] as const
}

export function getDeleteV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1JobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1JobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JobsJobIdReportsQueryKey(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/{jobId}/reports', params, keyArgs] as const
}

export function getV1JobsJobIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsJobIdReportsQueryKey>
  >({
    queryKey: getV1JobsJobIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .jobs(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1JobsJobIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1JobsJobIdReportsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1JobsJobIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1JobsJobIdReportsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1JobsJobIdReportsReportIdQueryKey(
  params: Parameters<typeof client.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/{jobId}/reports/{reportId}', params, params2, keyArgs] as const
}

export function getV1JobsJobIdReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JobsJobIdReportsReportIdQueryKey>
  >({
    queryKey: getV1JobsJobIdReportsReportIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .jobs(params)
        .reports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1JobsJobIdReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1JobsJobIdReportsReportIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1JobsJobIdReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JobsJobIdReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1JobsJobIdReportsReportIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1MediaResourceNameQueryKey(params: Parameters<typeof client.v1.media>[0]) {
  return ['v1', '/v1/media/{resourceName}', params] as const
}

export function getV1MediaResourceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.media>[0],
  options?: Parameters<ReturnType<typeof client.v1.media>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MediaResourceNameQueryKey>
  >({
    queryKey: getV1MediaResourceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MediaResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MediaResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MediaResourceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MediaResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MediaResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MediaResourceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ReportTypesQueryKey(
  options?: Parameters<typeof client.v1.reportTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reportTypes', keyArgs] as const
}

export function getV1ReportTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reportTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reportTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReportTypesQueryKey>
  >({
    queryKey: getV1ReportTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reportTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReportTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reportTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReportTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reportTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReportTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ReportTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reportTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReportTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reportTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReportTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
