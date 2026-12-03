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

export function getChannelsKey() {
  return ['channels'] as const
}

export function getHarvestJobsKey() {
  return ['harvest_jobs'] as const
}

export function getOriginEndpointsKey() {
  return ['origin_endpoints'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutChannelsIdConfigureLogsMutationKey() {
  return ['channels', '/channels/{id}/configure_logs', 'PUT'] as const
}

export function getPutChannelsIdConfigureLogsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsIdConfigureLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).configure_logs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsIdConfigureLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsIdConfigureLogsMutationOptions<TError, TOnMutateResult>(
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

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.post>[0]
          options?: Parameters<typeof client.channels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHarvestJobsQueryKey(options?: Parameters<typeof client.harvest_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['harvest_jobs', '/harvest_jobs', keyArgs] as const
}

export function getHarvestJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.harvest_jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHarvestJobsQueryKey>
  >({
    queryKey: getHarvestJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.harvest_jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHarvestJobs<
  TData = Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHarvestJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.harvest_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHarvestJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHarvestJobs<
  TData = Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHarvestJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.harvest_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHarvestJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHarvestJobsMutationKey() {
  return ['harvest_jobs', '/harvest_jobs', 'POST'] as const
}

export function getPostHarvestJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.harvest_jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.harvest_jobs.post>[0]
      options?: Parameters<typeof client.harvest_jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHarvestJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.harvest_jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHarvestJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.harvest_jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.harvest_jobs.post>[0]
          options?: Parameters<typeof client.harvest_jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHarvestJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOriginEndpointsQueryKey(
  options?: Parameters<typeof client.origin_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['origin_endpoints', '/origin_endpoints', keyArgs] as const
}

export function getOriginEndpointsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.origin_endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOriginEndpointsQueryKey>
  >({
    queryKey: getOriginEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.origin_endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOriginEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOriginEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.origin_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOriginEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOriginEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOriginEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.origin_endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOriginEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOriginEndpointsMutationKey() {
  return ['origin_endpoints', '/origin_endpoints', 'POST'] as const
}

export function getPostOriginEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.origin_endpoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.origin_endpoints.post>[0]
      options?: Parameters<typeof client.origin_endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOriginEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.origin_endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOriginEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.origin_endpoints.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.origin_endpoints.post>[0]
          options?: Parameters<typeof client.origin_endpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOriginEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsIdQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{id}', params] as const
}

export function getChannelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsIdQueryKey>
  >({
    queryKey: getChannelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChannelsIdMutationKey() {
  return ['channels', '/channels/{id}', 'PUT'] as const
}

export function getPutChannelsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['put']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsIdMutationKey() {
  return ['channels', '/channels/{id}', 'DELETE'] as const
}

export function getDeleteChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOriginEndpointsIdQueryKey(
  params: Parameters<typeof client.origin_endpoints>[0],
) {
  return ['origin_endpoints', '/origin_endpoints/{id}', params] as const
}

export function getOriginEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: Parameters<ReturnType<typeof client.origin_endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOriginEndpointsIdQueryKey>
  >({
    queryKey: getOriginEndpointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .origin_endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOriginEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOriginEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.origin_endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOriginEndpointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOriginEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOriginEndpointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.origin_endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOriginEndpointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOriginEndpointsIdMutationKey() {
  return ['origin_endpoints', '/origin_endpoints/{id}', 'PUT'] as const
}

export function getPutOriginEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.origin_endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[0]
      options?: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOriginEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.origin_endpoints(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[0]
          options?: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOriginEndpointsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOriginEndpointsIdMutationKey() {
  return ['origin_endpoints', '/origin_endpoints/{id}', 'DELETE'] as const
}

export function getDeleteOriginEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.origin_endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOriginEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.origin_endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOriginEndpointsIdMutationOptions<TError, TOnMutateResult>(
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

export function getHarvestJobsIdQueryKey(params: Parameters<typeof client.harvest_jobs>[0]) {
  return ['harvest_jobs', '/harvest_jobs/{id}', params] as const
}

export function getHarvestJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.harvest_jobs>[0],
  options?: Parameters<ReturnType<typeof client.harvest_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHarvestJobsIdQueryKey>
  >({
    queryKey: getHarvestJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .harvest_jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHarvestJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.harvest_jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHarvestJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.harvest_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHarvestJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHarvestJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.harvest_jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHarvestJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.harvest_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHarvestJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutChannelsIdCredentialsMutationKey() {
  return ['channels', '/channels/{id}/credentials', 'PUT'] as const
}

export function getPutChannelsIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).credentials.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsIdCredentialsMutationOptions<TError, TOnMutateResult>(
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

export function getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsMutationKey() {
  return [
    'channels',
    '/channels/{id}/ingest_endpoints/{ingest_endpoint_id}/credentials',
    'PUT',
  ] as const
}

export function getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['ingest_endpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .ingest_endpoints(params2)
        .credentials.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsIdIngestEndpointsIngestEndpointIdCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['ingest_endpoints']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.channels>['ingest_endpoints']
              >['credentials']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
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
  const mutationDefaults =
    getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsMutationOptions<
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
