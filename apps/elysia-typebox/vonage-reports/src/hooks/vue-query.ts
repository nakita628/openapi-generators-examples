import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getV2ReportsQueryOptions(options: Parameters<typeof client.v2.reports.get>[0]) {
  return {
    queryKey: getV2ReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Reports<
  TData = Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.reports.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.reports.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.reports.post>[0]
            options?: Parameters<typeof client.v2.reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getV2ReportsRecordsQueryOptions(
  options: Parameters<typeof client.v2.reports.records.get>[0],
) {
  return {
    queryKey: getV2ReportsRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.reports.records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.reports.records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.reports.records.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ReportsRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.reports.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ReportsRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.reports.records.get({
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

export function getV2ReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
) {
  return ['v2', '/v2/reports/{report_id}', toValue(params)] as const
}

export function getV2ReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ReportsReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ReportsReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>) {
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
      const { data, error } = await client.v2.reports(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV3MediaFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.media>[0]>,
) {
  return ['v3', '/v3/media/{file_id}', toValue(params)] as const
}

export function getV3MediaFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.media>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3MediaFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3MediaFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3MediaFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3MediaFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
