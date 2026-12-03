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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1JobsQueryKey(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs', keyArgs] as const
}

export function getV1JobsQueryOptions(options?: Parameters<typeof client.v1.jobs.get>[0]) {
  return {
    queryKey: getV1JobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1JobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1JobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.jobs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jobs.post>[0]
            options?: Parameters<typeof client.v1.jobs.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/{jobId}', toValue(params), keyArgs] as const
}

export function getV1JobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JobsJobIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1JobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1JobsJobIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1JobsJobIdMutationKey() {
  return ['v1', '/v1/jobs/{jobId}', 'DELETE'] as const
}

export function getDeleteV1JobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>) {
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
      const { data, error } = await client.v1.jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1JobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jobs/{jobId}/reports', toValue(params), keyArgs] as const
}

export function getV1JobsJobIdReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JobsJobIdReportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .jobs(toValue(params))
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jobs>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JobsJobIdReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jobs>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1JobsJobIdReportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .jobs(toValue(params))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1JobsJobIdReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/jobs/{jobId}/reports/{reportId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1JobsJobIdReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JobsJobIdReportsReportIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .jobs(toValue(params))
        .reports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.jobs>['reports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.jobs>['reports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JobsJobIdReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1JobsJobIdReportsReportIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .jobs(toValue(params))
          .reports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1MediaResourceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.media>[0]>,
) {
  return ['v1', '/v1/media/{resourceName}', toValue(params)] as const
}

export function getV1MediaResourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.media>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MediaResourceNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MediaResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MediaResourceNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1MediaResourceNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV1ReportTypesQueryOptions(
  options?: Parameters<typeof client.v1.reportTypes.get>[0],
) {
  return {
    queryKey: getV1ReportTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reportTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reportTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.reportTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ReportTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reportTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reportTypes.get({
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
