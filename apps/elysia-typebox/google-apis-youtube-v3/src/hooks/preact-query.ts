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

export function getYoutubeKey() {
  return ['youtube'] as const
}

export function getPostYoutubeV3AbuseReportsMutationKey() {
  return ['youtube', '/youtube/v3/abuseReports', 'POST'] as const
}

export function getPostYoutubeV3AbuseReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.abuseReports.post>[0]
      options: Parameters<typeof client.youtube.v3.abuseReports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3AbuseReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.abuseReports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3AbuseReports<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.abuseReports.post>[0]
          options: Parameters<typeof client.youtube.v3.abuseReports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3AbuseReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3ActivitiesQueryKey(
  options: Parameters<typeof client.youtube.v3.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/activities', keyArgs] as const
}

export function getYoutubeV3ActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3ActivitiesQueryKey>
  >({
    queryKey: getYoutubeV3ActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3CaptionsQueryKey(
  options: Parameters<typeof client.youtube.v3.captions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/captions', keyArgs] as const
}

export function getYoutubeV3CaptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.captions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.captions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3CaptionsQueryKey>
  >({
    queryKey: getYoutubeV3CaptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.captions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Captions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.captions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.captions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CaptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.captions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3CaptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Captions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.captions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.captions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CaptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.captions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3CaptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3CaptionsMutationKey() {
  return ['youtube', '/youtube/v3/captions', 'PUT'] as const
}

export function getPutYoutubeV3CaptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.captions.put>[0]
      options: Parameters<typeof client.youtube.v3.captions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3CaptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.captions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.captions.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.captions.put>[0]
          options: Parameters<typeof client.youtube.v3.captions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3CaptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3CaptionsMutationKey() {
  return ['youtube', '/youtube/v3/captions', 'POST'] as const
}

export function getPostYoutubeV3CaptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.captions.post>[0]
      options: Parameters<typeof client.youtube.v3.captions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3CaptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.captions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.captions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.captions.post>[0]
          options: Parameters<typeof client.youtube.v3.captions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3CaptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3CaptionsMutationKey() {
  return ['youtube', '/youtube/v3/captions', 'DELETE'] as const
}

export function getDeleteYoutubeV3CaptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.captions.delete>[0]
      options: Parameters<typeof client.youtube.v3.captions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3CaptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.captions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.captions.delete>[0]
          options: Parameters<typeof client.youtube.v3.captions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3CaptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3CaptionsIdQueryKey(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/captions/{id}', params, keyArgs] as const
}

export function getYoutubeV3CaptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3CaptionsIdQueryKey>
  >({
    queryKey: getYoutubeV3CaptionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3
        .captions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3CaptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CaptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getYoutubeV3CaptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseYoutubeV3CaptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CaptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getYoutubeV3CaptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostYoutubeV3ChannelBannersInsertMutationKey() {
  return ['youtube', '/youtube/v3/channelBanners/insert', 'POST'] as const
}

export function getPostYoutubeV3ChannelBannersInsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[0]
      options?: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3ChannelBannersInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.channelBanners.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3ChannelBannersInsert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[0]
          options?: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3ChannelBannersInsertMutationOptions<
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

export function getYoutubeV3ChannelSectionsQueryKey(
  options: Parameters<typeof client.youtube.v3.channelSections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/channelSections', keyArgs] as const
}

export function getYoutubeV3ChannelSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.channelSections.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3ChannelSectionsQueryKey>
  >({
    queryKey: getYoutubeV3ChannelSectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.channelSections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3ChannelSections<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ChannelSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.channelSections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3ChannelSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3ChannelSections<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ChannelSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.channelSections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3ChannelSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3ChannelSectionsMutationKey() {
  return ['youtube', '/youtube/v3/channelSections', 'PUT'] as const
}

export function getPutYoutubeV3ChannelSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.channelSections.put>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3ChannelSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.channelSections.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.channelSections.put>[0]
          options: Parameters<typeof client.youtube.v3.channelSections.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3ChannelSectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3ChannelSectionsMutationKey() {
  return ['youtube', '/youtube/v3/channelSections', 'POST'] as const
}

export function getPostYoutubeV3ChannelSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.channelSections.post>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3ChannelSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.channelSections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.channelSections.post>[0]
          options: Parameters<typeof client.youtube.v3.channelSections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3ChannelSectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3ChannelSectionsMutationKey() {
  return ['youtube', '/youtube/v3/channelSections', 'DELETE'] as const
}

export function getDeleteYoutubeV3ChannelSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.channelSections.delete>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3ChannelSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.channelSections.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.channelSections.delete>[0]
          options: Parameters<typeof client.youtube.v3.channelSections.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3ChannelSectionsMutationOptions<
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

export function getYoutubeV3ChannelsQueryKey(
  options: Parameters<typeof client.youtube.v3.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/channels', keyArgs] as const
}

export function getYoutubeV3ChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3ChannelsQueryKey>
  >({
    queryKey: getYoutubeV3ChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Channels<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3ChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Channels<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3ChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3ChannelsMutationKey() {
  return ['youtube', '/youtube/v3/channels', 'PUT'] as const
}

export function getPutYoutubeV3ChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.channels.put>[0]
      options: Parameters<typeof client.youtube.v3.channels.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3ChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.channels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.channels.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.channels.put>[0]
          options: Parameters<typeof client.youtube.v3.channels.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3ChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3CommentThreadsQueryKey(
  options: Parameters<typeof client.youtube.v3.commentThreads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/commentThreads', keyArgs] as const
}

export function getYoutubeV3CommentThreadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.commentThreads.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3CommentThreadsQueryKey>
  >({
    queryKey: getYoutubeV3CommentThreadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.commentThreads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3CommentThreads<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CommentThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.commentThreads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3CommentThreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3CommentThreads<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CommentThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.commentThreads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3CommentThreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3CommentThreadsMutationKey() {
  return ['youtube', '/youtube/v3/commentThreads', 'PUT'] as const
}

export function getPutYoutubeV3CommentThreadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.commentThreads.put>[0]
      options?: Parameters<typeof client.youtube.v3.commentThreads.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3CommentThreadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.commentThreads.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3CommentThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.commentThreads.put>[0]
          options?: Parameters<typeof client.youtube.v3.commentThreads.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3CommentThreadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3CommentThreadsMutationKey() {
  return ['youtube', '/youtube/v3/commentThreads', 'POST'] as const
}

export function getPostYoutubeV3CommentThreadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.commentThreads.post>[0]
      options: Parameters<typeof client.youtube.v3.commentThreads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3CommentThreadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.commentThreads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3CommentThreads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.commentThreads.post>[0]
          options: Parameters<typeof client.youtube.v3.commentThreads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3CommentThreadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3CommentsQueryKey(
  options: Parameters<typeof client.youtube.v3.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/comments', keyArgs] as const
}

export function getYoutubeV3CommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3CommentsQueryKey>
  >({
    queryKey: getYoutubeV3CommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Comments<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3CommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Comments<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3CommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3CommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3CommentsMutationKey() {
  return ['youtube', '/youtube/v3/comments', 'PUT'] as const
}

export function getPutYoutubeV3CommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.comments.put>[0]
      options: Parameters<typeof client.youtube.v3.comments.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3CommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.comments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.comments.put>[0]
          options: Parameters<typeof client.youtube.v3.comments.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3CommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3CommentsMutationKey() {
  return ['youtube', '/youtube/v3/comments', 'POST'] as const
}

export function getPostYoutubeV3CommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.comments.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3CommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.comments.post>[0]
          options: Parameters<typeof client.youtube.v3.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3CommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3CommentsMutationKey() {
  return ['youtube', '/youtube/v3/comments', 'DELETE'] as const
}

export function getDeleteYoutubeV3CommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.comments.delete>[0]
      options: Parameters<typeof client.youtube.v3.comments.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3CommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.comments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.comments.delete>[0]
          options: Parameters<typeof client.youtube.v3.comments.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3CommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3CommentsMarkAsSpamMutationKey() {
  return ['youtube', '/youtube/v3/comments/markAsSpam', 'POST'] as const
}

export function getPostYoutubeV3CommentsMarkAsSpamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3CommentsMarkAsSpamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.comments.markAsSpam.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3CommentsMarkAsSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[0]
          options: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3CommentsMarkAsSpamMutationOptions<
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

export function getPostYoutubeV3CommentsSetModerationStatusMutationKey() {
  return ['youtube', '/youtube/v3/comments/setModerationStatus', 'POST'] as const
}

export function getPostYoutubeV3CommentsSetModerationStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3CommentsSetModerationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.comments.setModerationStatus.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3CommentsSetModerationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[0]
          options: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3CommentsSetModerationStatusMutationOptions<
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

export function getYoutubeV3I18nLanguagesQueryKey(
  options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/i18nLanguages', keyArgs] as const
}

export function getYoutubeV3I18nLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3I18nLanguagesQueryKey>
  >({
    queryKey: getYoutubeV3I18nLanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.i18nLanguages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3I18nLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3I18nLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3I18nLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3I18nLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3I18nLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3I18nLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3I18nRegionsQueryKey(
  options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/i18nRegions', keyArgs] as const
}

export function getYoutubeV3I18nRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3I18nRegionsQueryKey>
  >({
    queryKey: getYoutubeV3I18nRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.i18nRegions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3I18nRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3I18nRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3I18nRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3I18nRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3I18nRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3I18nRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3LiveBroadcastsQueryKey(
  options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveBroadcasts', keyArgs] as const
}

export function getYoutubeV3LiveBroadcastsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3LiveBroadcastsQueryKey>
  >({
    queryKey: getYoutubeV3LiveBroadcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3LiveBroadcasts<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3LiveBroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3LiveBroadcasts<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveBroadcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3LiveBroadcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3LiveBroadcastsMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'PUT'] as const
}

export function getPutYoutubeV3LiveBroadcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3LiveBroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3LiveBroadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[0]
          options: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3LiveBroadcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3LiveBroadcastsMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'POST'] as const
}

export function getPostYoutubeV3LiveBroadcastsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveBroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[0]
          options: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveBroadcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3LiveBroadcastsMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'DELETE'] as const
}

export function getDeleteYoutubeV3LiveBroadcastsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3LiveBroadcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3LiveBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[0]
          options: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3LiveBroadcastsMutationOptions<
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

export function getPostYoutubeV3LiveBroadcastsBindMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/bind', 'POST'] as const
}

export function getPostYoutubeV3LiveBroadcastsBindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveBroadcastsBindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.bind.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveBroadcastsBind<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[0]
          options: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveBroadcastsBindMutationOptions<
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

export function getPostYoutubeV3LiveBroadcastsCuepointMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/cuepoint', 'POST'] as const
}

export function getPostYoutubeV3LiveBroadcastsCuepointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[0]
      options?: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveBroadcastsCuepointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.cuepoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveBroadcastsCuepoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[0]
          options?: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveBroadcastsCuepointMutationOptions<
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

export function getPostYoutubeV3LiveBroadcastsTransitionMutationKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/transition', 'POST'] as const
}

export function getPostYoutubeV3LiveBroadcastsTransitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveBroadcastsTransitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveBroadcasts.transition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveBroadcastsTransition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[0]
          options: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveBroadcastsTransitionMutationOptions<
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

export function getPostYoutubeV3LiveChatBansMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/bans', 'POST'] as const
}

export function getPostYoutubeV3LiveChatBansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.bans.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.bans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveChatBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.bans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveChatBans<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveChat.bans.post>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.bans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveChatBansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3LiveChatBansMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/bans', 'DELETE'] as const
}

export function getDeleteYoutubeV3LiveChatBansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3LiveChatBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.bans.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3LiveChatBans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3LiveChatBansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3LiveChatMessagesQueryKey(
  options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveChat/messages', keyArgs] as const
}

export function getYoutubeV3LiveChatMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3LiveChatMessagesQueryKey>
  >({
    queryKey: getYoutubeV3LiveChatMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.liveChat.messages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3LiveChatMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveChatMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3LiveChatMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3LiveChatMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveChatMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3LiveChatMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostYoutubeV3LiveChatMessagesMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/messages', 'POST'] as const
}

export function getPostYoutubeV3LiveChatMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.messages.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveChat.messages.post>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveChatMessagesMutationOptions<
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

export function getDeleteYoutubeV3LiveChatMessagesMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/messages', 'DELETE'] as const
}

export function getDeleteYoutubeV3LiveChatMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3LiveChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.messages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3LiveChatMessagesMutationOptions<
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

export function getYoutubeV3LiveChatModeratorsQueryKey(
  options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveChat/moderators', keyArgs] as const
}

export function getYoutubeV3LiveChatModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3LiveChatModeratorsQueryKey>
  >({
    queryKey: getYoutubeV3LiveChatModeratorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.liveChat.moderators.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3LiveChatModerators<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveChatModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getYoutubeV3LiveChatModeratorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseYoutubeV3LiveChatModerators<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveChatModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getYoutubeV3LiveChatModeratorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostYoutubeV3LiveChatModeratorsMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/moderators', 'POST'] as const
}

export function getPostYoutubeV3LiveChatModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveChatModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveChatModeratorsMutationOptions<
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

export function getDeleteYoutubeV3LiveChatModeratorsMutationKey() {
  return ['youtube', '/youtube/v3/liveChat/moderators', 'DELETE'] as const
}

export function getDeleteYoutubeV3LiveChatModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3LiveChatModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveChat.moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[0]
          options: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3LiveChatModeratorsMutationOptions<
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

export function getYoutubeV3LiveStreamsQueryKey(
  options: Parameters<typeof client.youtube.v3.liveStreams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveStreams', keyArgs] as const
}

export function getYoutubeV3LiveStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.liveStreams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3LiveStreamsQueryKey>
  >({
    queryKey: getYoutubeV3LiveStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.liveStreams.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3LiveStreams<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveStreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3LiveStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3LiveStreams<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3LiveStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.liveStreams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3LiveStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3LiveStreamsMutationKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'PUT'] as const
}

export function getPutYoutubeV3LiveStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveStreams.put>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3LiveStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveStreams.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveStreams.put>[0]
          options: Parameters<typeof client.youtube.v3.liveStreams.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3LiveStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3LiveStreamsMutationKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'POST'] as const
}

export function getPostYoutubeV3LiveStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.liveStreams.post>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3LiveStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.liveStreams.post>[0]
          options: Parameters<typeof client.youtube.v3.liveStreams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3LiveStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3LiveStreamsMutationKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'DELETE'] as const
}

export function getDeleteYoutubeV3LiveStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.liveStreams.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3LiveStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.liveStreams.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.liveStreams.delete>[0]
          options: Parameters<typeof client.youtube.v3.liveStreams.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3LiveStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3MembersQueryKey(
  options: Parameters<typeof client.youtube.v3.members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/members', keyArgs] as const
}

export function getYoutubeV3MembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.members.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3MembersQueryKey>
  >({
    queryKey: getYoutubeV3MembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.members.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Members<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3MembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3MembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Members<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.members.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3MembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3MembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3MembershipsLevelsQueryKey(
  options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/membershipsLevels', keyArgs] as const
}

export function getYoutubeV3MembershipsLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3MembershipsLevelsQueryKey>
  >({
    queryKey: getYoutubeV3MembershipsLevelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.membershipsLevels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3MembershipsLevels<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3MembershipsLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3MembershipsLevelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3MembershipsLevels<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3MembershipsLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3MembershipsLevelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3PlaylistImagesQueryKey(
  options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlistImages', keyArgs] as const
}

export function getYoutubeV3PlaylistImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>['error'], null>,
>(options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3PlaylistImagesQueryKey>
  >({
    queryKey: getYoutubeV3PlaylistImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.playlistImages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3PlaylistImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getYoutubeV3PlaylistImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3PlaylistImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getYoutubeV3PlaylistImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3PlaylistImagesMutationKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'PUT'] as const
}

export function getPutYoutubeV3PlaylistImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlistImages.put>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3PlaylistImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistImages.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3PlaylistImages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlistImages.put>[0]
          options?: Parameters<typeof client.youtube.v3.playlistImages.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3PlaylistImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3PlaylistImagesMutationKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'POST'] as const
}

export function getPostYoutubeV3PlaylistImagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlistImages.post>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3PlaylistImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3PlaylistImages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlistImages.post>[0]
          options?: Parameters<typeof client.youtube.v3.playlistImages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3PlaylistImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3PlaylistImagesMutationKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'DELETE'] as const
}

export function getDeleteYoutubeV3PlaylistImagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.playlistImages.delete>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3PlaylistImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistImages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3PlaylistImages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.playlistImages.delete>[0]
          options?: Parameters<typeof client.youtube.v3.playlistImages.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3PlaylistImagesMutationOptions<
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

export function getYoutubeV3PlaylistItemsQueryKey(
  options: Parameters<typeof client.youtube.v3.playlistItems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlistItems', keyArgs] as const
}

export function getYoutubeV3PlaylistItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.playlistItems.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3PlaylistItemsQueryKey>
  >({
    queryKey: getYoutubeV3PlaylistItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.playlistItems.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3PlaylistItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.playlistItems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3PlaylistItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3PlaylistItems<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.playlistItems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3PlaylistItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3PlaylistItemsMutationKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'PUT'] as const
}

export function getPutYoutubeV3PlaylistItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlistItems.put>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3PlaylistItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistItems.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlistItems.put>[0]
          options: Parameters<typeof client.youtube.v3.playlistItems.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3PlaylistItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3PlaylistItemsMutationKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'POST'] as const
}

export function getPostYoutubeV3PlaylistItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlistItems.post>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3PlaylistItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlistItems.post>[0]
          options: Parameters<typeof client.youtube.v3.playlistItems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3PlaylistItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3PlaylistItemsMutationKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'DELETE'] as const
}

export function getDeleteYoutubeV3PlaylistItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.playlistItems.delete>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3PlaylistItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlistItems.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3PlaylistItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.playlistItems.delete>[0]
          options: Parameters<typeof client.youtube.v3.playlistItems.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3PlaylistItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3PlaylistsQueryKey(
  options: Parameters<typeof client.youtube.v3.playlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlists', keyArgs] as const
}

export function getYoutubeV3PlaylistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.playlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3PlaylistsQueryKey>
  >({
    queryKey: getYoutubeV3PlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.playlists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Playlists<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.playlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3PlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Playlists<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3PlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.playlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3PlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3PlaylistsMutationKey() {
  return ['youtube', '/youtube/v3/playlists', 'PUT'] as const
}

export function getPutYoutubeV3PlaylistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlists.put>[0]
      options: Parameters<typeof client.youtube.v3.playlists.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3PlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlists.put>[0]
          options: Parameters<typeof client.youtube.v3.playlists.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3PlaylistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3PlaylistsMutationKey() {
  return ['youtube', '/youtube/v3/playlists', 'POST'] as const
}

export function getPostYoutubeV3PlaylistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.playlists.post>[0]
      options: Parameters<typeof client.youtube.v3.playlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3PlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.playlists.post>[0]
          options: Parameters<typeof client.youtube.v3.playlists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3PlaylistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3PlaylistsMutationKey() {
  return ['youtube', '/youtube/v3/playlists', 'DELETE'] as const
}

export function getDeleteYoutubeV3PlaylistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.playlists.delete>[0]
      options: Parameters<typeof client.youtube.v3.playlists.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3PlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.playlists.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.playlists.delete>[0]
          options: Parameters<typeof client.youtube.v3.playlists.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3PlaylistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3SearchQueryKey(
  options: Parameters<typeof client.youtube.v3.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/search', keyArgs] as const
}

export function getYoutubeV3SearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.search.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3SearchQueryKey>
  >({
    queryKey: getYoutubeV3SearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Search<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3SearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Search<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3SearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3SubscriptionsQueryKey(
  options: Parameters<typeof client.youtube.v3.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/subscriptions', keyArgs] as const
}

export function getYoutubeV3SubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3SubscriptionsQueryKey>
  >({
    queryKey: getYoutubeV3SubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Subscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3SubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Subscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3SubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostYoutubeV3SubscriptionsMutationKey() {
  return ['youtube', '/youtube/v3/subscriptions', 'POST'] as const
}

export function getPostYoutubeV3SubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.subscriptions.post>[0]
      options: Parameters<typeof client.youtube.v3.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.subscriptions.post>[0]
          options: Parameters<typeof client.youtube.v3.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3SubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3SubscriptionsMutationKey() {
  return ['youtube', '/youtube/v3/subscriptions', 'DELETE'] as const
}

export function getDeleteYoutubeV3SubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.subscriptions.delete>[0]
      options: Parameters<typeof client.youtube.v3.subscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.subscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3Subscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.subscriptions.delete>[0]
          options: Parameters<typeof client.youtube.v3.subscriptions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3SubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3SuperChatEventsQueryKey(
  options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/superChatEvents', keyArgs] as const
}

export function getYoutubeV3SuperChatEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3SuperChatEventsQueryKey>
  >({
    queryKey: getYoutubeV3SuperChatEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.superChatEvents.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3SuperChatEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SuperChatEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3SuperChatEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3SuperChatEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3SuperChatEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3SuperChatEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostYoutubeV3TestsMutationKey() {
  return ['youtube', '/youtube/v3/tests', 'POST'] as const
}

export function getPostYoutubeV3TestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.tests.post>[0]
      options: Parameters<typeof client.youtube.v3.tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3TestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Tests<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.tests.post>[0]
          options: Parameters<typeof client.youtube.v3.tests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3TestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3ThirdPartyLinksQueryKey(
  options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/thirdPartyLinks', keyArgs] as const
}

export function getYoutubeV3ThirdPartyLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3ThirdPartyLinksQueryKey>
  >({
    queryKey: getYoutubeV3ThirdPartyLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.thirdPartyLinks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3ThirdPartyLinks<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ThirdPartyLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3ThirdPartyLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3ThirdPartyLinks<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3ThirdPartyLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3ThirdPartyLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3ThirdPartyLinksMutationKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'PUT'] as const
}

export function getPutYoutubeV3ThirdPartyLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3ThirdPartyLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.thirdPartyLinks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[0]
          options: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3ThirdPartyLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3ThirdPartyLinksMutationKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'POST'] as const
}

export function getPostYoutubeV3ThirdPartyLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3ThirdPartyLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.thirdPartyLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[0]
          options: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3ThirdPartyLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3ThirdPartyLinksMutationKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'DELETE'] as const
}

export function getDeleteYoutubeV3ThirdPartyLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3ThirdPartyLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.thirdPartyLinks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[0]
          options: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3ThirdPartyLinksMutationOptions<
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

export function getPostYoutubeV3ThumbnailsSetMutationKey() {
  return ['youtube', '/youtube/v3/thumbnails/set', 'POST'] as const
}

export function getPostYoutubeV3ThumbnailsSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.thumbnails.set.post>[0]
      options: Parameters<typeof client.youtube.v3.thumbnails.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3ThumbnailsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.thumbnails.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3ThumbnailsSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.thumbnails.set.post>[0]
          options: Parameters<typeof client.youtube.v3.thumbnails.set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3ThumbnailsSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3VideoAbuseReportReasonsQueryKey(
  options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videoAbuseReportReasons', keyArgs] as const
}

export function getYoutubeV3VideoAbuseReportReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3VideoAbuseReportReasonsQueryKey>
  >({
    queryKey: getYoutubeV3VideoAbuseReportReasonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.videoAbuseReportReasons.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3VideoAbuseReportReasons<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideoAbuseReportReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getYoutubeV3VideoAbuseReportReasonsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseYoutubeV3VideoAbuseReportReasons<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideoAbuseReportReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getYoutubeV3VideoAbuseReportReasonsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getYoutubeV3VideoCategoriesQueryKey(
  options: Parameters<typeof client.youtube.v3.videoCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videoCategories', keyArgs] as const
}

export function getYoutubeV3VideoCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.videoCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3VideoCategoriesQueryKey>
  >({
    queryKey: getYoutubeV3VideoCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.videoCategories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3VideoCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideoCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videoCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3VideoCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3VideoCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideoCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videoCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3VideoCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getYoutubeV3VideosQueryKey(
  options: Parameters<typeof client.youtube.v3.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videos', keyArgs] as const
}

export function getYoutubeV3VideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>['error'], null>,
>(options: Parameters<typeof client.youtube.v3.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3VideosQueryKey>
  >({
    queryKey: getYoutubeV3VideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3Videos<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3Videos<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutYoutubeV3VideosMutationKey() {
  return ['youtube', '/youtube/v3/videos', 'PUT'] as const
}

export function getPutYoutubeV3VideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.videos.put>[0]
      options: Parameters<typeof client.youtube.v3.videos.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutYoutubeV3VideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.videos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.videos.put>[0]
          options: Parameters<typeof client.youtube.v3.videos.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutYoutubeV3VideosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3VideosMutationKey() {
  return ['youtube', '/youtube/v3/videos', 'POST'] as const
}

export function getPostYoutubeV3VideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.videos.post>[0]
      options: Parameters<typeof client.youtube.v3.videos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3VideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.videos.post>[0]
          options: Parameters<typeof client.youtube.v3.videos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3VideosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteYoutubeV3VideosMutationKey() {
  return ['youtube', '/youtube/v3/videos', 'DELETE'] as const
}

export function getDeleteYoutubeV3VideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.videos.delete>[0]
      options: Parameters<typeof client.youtube.v3.videos.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteYoutubeV3VideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.videos.delete>[0]
          options: Parameters<typeof client.youtube.v3.videos.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteYoutubeV3VideosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getYoutubeV3VideosGetRatingQueryKey(
  options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videos/getRating', keyArgs] as const
}

export function getYoutubeV3VideosGetRatingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getYoutubeV3VideosGetRatingQueryKey>
  >({
    queryKey: getYoutubeV3VideosGetRatingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.youtube.v3.videos.getRating.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useYoutubeV3VideosGetRating<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideosGetRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getYoutubeV3VideosGetRatingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseYoutubeV3VideosGetRating<
  TData = Extract<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getYoutubeV3VideosGetRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getYoutubeV3VideosGetRatingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostYoutubeV3VideosRateMutationKey() {
  return ['youtube', '/youtube/v3/videos/rate', 'POST'] as const
}

export function getPostYoutubeV3VideosRateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.videos.rate.post>[0]
      options: Parameters<typeof client.youtube.v3.videos.rate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3VideosRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.videos.rate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3VideosRate<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.videos.rate.post>[0]
          options: Parameters<typeof client.youtube.v3.videos.rate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3VideosRateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3VideosReportAbuseMutationKey() {
  return ['youtube', '/youtube/v3/videos/reportAbuse', 'POST'] as const
}

export function getPostYoutubeV3VideosReportAbuseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[0]
      options?: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3VideosReportAbuseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.videos.reportAbuse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3VideosReportAbuse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[0]
          options?: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3VideosReportAbuseMutationOptions<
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

export function getPostYoutubeV3WatermarksSetMutationKey() {
  return ['youtube', '/youtube/v3/watermarks/set', 'POST'] as const
}

export function getPostYoutubeV3WatermarksSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.youtube.v3.watermarks.set.post>[0]
      options: Parameters<typeof client.youtube.v3.watermarks.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3WatermarksSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.watermarks.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3WatermarksSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.youtube.v3.watermarks.set.post>[0]
          options: Parameters<typeof client.youtube.v3.watermarks.set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3WatermarksSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostYoutubeV3WatermarksUnsetMutationKey() {
  return ['youtube', '/youtube/v3/watermarks/unset', 'POST'] as const
}

export function getPostYoutubeV3WatermarksUnsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.youtube.v3.watermarks.unset.post>[0]
      options: Parameters<typeof client.youtube.v3.watermarks.unset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYoutubeV3WatermarksUnsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.youtube.v3.watermarks.unset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostYoutubeV3WatermarksUnset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.youtube.v3.watermarks.unset.post>[0]
          options: Parameters<typeof client.youtube.v3.watermarks.unset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYoutubeV3WatermarksUnsetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
