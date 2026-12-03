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

export function get_20200801Key() {
  return ['2020-08-01'] as const
}

export function get20200801StudiosStudioIdEulaAcceptancesQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/eula-acceptances', params, keyArgs] as const
}

export function get20200801StudiosStudioIdEulaAcceptancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdEulaAcceptancesQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdEulaAcceptancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['eula-acceptances'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdEulaAcceptances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdEulaAcceptancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdEulaAcceptancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdEulaAcceptances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdEulaAcceptancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdEulaAcceptancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdEulaAcceptancesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/eula-acceptances', 'POST'] as const
}

export function getPost20200801StudiosStudioIdEulaAcceptancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdEulaAcceptancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['eula-acceptances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdEulaAcceptances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdEulaAcceptancesMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/launch-profiles', params, keyArgs] as const
}

export function get20200801StudiosStudioIdLaunchProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdLaunchProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdLaunchProfilesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/launch-profiles', 'POST'] as const
}

export function getPost20200801StudiosStudioIdLaunchProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdLaunchProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdLaunchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdLaunchProfilesMutationOptions<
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

export function get20200801StudiosStudioIdStreamingImagesQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-images', params, keyArgs] as const
}

export function get20200801StudiosStudioIdStreamingImagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingImagesQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-images'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingImages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingImagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingImages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingImagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdStreamingImagesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-images', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStreamingImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-images'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStreamingImagesMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionsQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions',
    params,
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingSessions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingSessions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdStreamingSessionsMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-sessions', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStreamingSessionsMutationOptions<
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .streams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStreams<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['streams']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['streams']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationOptions<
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

export function get20200801StudiosQueryKey(
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios', keyArgs] as const
}

export function get20200801StudiosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosQueryKey>
  >({
    queryKey: get20200801StudiosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01'].studios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20200801Studios<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20200801StudiosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20200801Studios<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20200801StudiosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20200801StudiosMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios', 'POST'] as const
}

export function getPost20200801StudiosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
      options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].studios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801Studios<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
          options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20200801StudiosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdStudioComponentsQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components',
    params,
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStudioComponentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStudioComponentsQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStudioComponentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['studio-components'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStudioComponents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStudioComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStudioComponentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStudioComponents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStudioComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStudioComponentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdStudioComponentsMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/studio-components', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStudioComponentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStudioComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['studio-components'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStudioComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStudioComponentsMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['delete']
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
    getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['patch']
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
    getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    params,
    params2,
    params3,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey
    >
  >({
    queryKey: get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .membership(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .membership(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['delete']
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
    getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .membership(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['patch']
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
    getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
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

export function get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-images'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-images'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['delete']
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
    getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-images'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['patch']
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
    getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingSessionsSessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingSessionsSessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStreamingSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['delete']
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
    getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationOptions<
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

export function get20200801StudiosStudioIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
) {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', params] as const
}

export function get20200801StudiosStudioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'DELETE'] as const
}

export function getDelete20200801StudiosStudioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].studios(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20200801StudiosStudioIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatch20200801StudiosStudioIdMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'PATCH'] as const
}

export function getPatch20200801StudiosStudioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].studios(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatch20200801StudiosStudioIdMutationOptions<TError, TOnMutateResult>(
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

export function get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['studio-components'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['studio-components'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['delete']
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
    getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['studio-components'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['patch']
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
    getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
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

export function get20200801StudiosStudioIdMembershipPrincipalIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdMembershipPrincipalIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdMembershipPrincipalIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdMembershipPrincipalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        .membership(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdMembershipPrincipalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdMembershipPrincipalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdMembershipPrincipalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdMembershipPrincipalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        .membership(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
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
  const mutationDefaults = getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationOptions<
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

export function get20200801EulasEulaIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
) {
  return ['2020-08-01', '/2020-08-01/eulas/{eulaId}', params] as const
}

export function get20200801EulasEulaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801EulasEulaIdQueryKey>
  >({
    queryKey: get20200801EulasEulaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .eulas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801EulasEulaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801EulasEulaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801EulasEulaIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801EulasEulaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801EulasEulaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801EulasEulaIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/details',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/init#launchProfileProtocolVersions&launchPurpose&platform',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey
    >
  >({
    queryKey:
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        ['init#launchProfileProtocolVersions&launchPurpose&platform'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups/{backupId}',
    params,
    params2,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-session-backups'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingSessionBackupsBackupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingSessionBackupsBackupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams/{streamId}',
    params,
    params2,
    params3,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
      >['streams']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['streams']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .streams(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['streams']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['streams']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801EulasQueryKey(
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/eulas', keyArgs] as const
}

export function get20200801EulasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801EulasQueryKey>
  >({
    queryKey: get20200801EulasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01'].eulas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20200801Eulas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801EulasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20200801EulasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20200801Eulas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801EulasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20200801EulasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .membership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['launch-profiles'](params2)
        .membership.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['post']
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
    getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionBackupsQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups',
    params,
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionBackupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdStreamingSessionBackupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-session-backups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdStreamingSessionBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2020-08-01']['studios']
              >['streaming-session-backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionBackupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdStreamingSessionBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2020-08-01']['studios']
              >['streaming-session-backups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdStreamingSessionBackupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdMembershipQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/membership', params, keyArgs] as const
}

export function get20200801StudiosStudioIdMembershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801StudiosStudioIdMembershipQueryKey>
  >({
    queryKey: get20200801StudiosStudioIdMembershipQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        .membership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801StudiosStudioIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801StudiosStudioIdMembershipQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801StudiosStudioIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801StudiosStudioIdMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801StudiosStudioIdMembershipQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdMembershipMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/membership', 'POST'] as const
}

export function getPost20200801StudiosStudioIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        .membership.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdMembershipMutationOptions<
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

export function get20200801TagsResourceArnQueryKey(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
) {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', params] as const
}

export function get20200801TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20200801TagsResourceArnQueryKey>
  >({
    queryKey: get20200801TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2020-08-01']
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20200801TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20200801TagsResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20200801TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20200801TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20200801TagsResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20200801TagsResourceArnMutationKey() {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', 'POST'] as const
}

export function getPost20200801TagsResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20200801TagsResourceArnMutationOptions<TError, TOnMutateResult>(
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/start',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['start']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['start']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['start']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationOptions<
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

export function getPut20200801StudiosStudioIdSsoConfigurationMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/sso-configuration', 'PUT'] as const
}

export function getPut20200801StudiosStudioIdSsoConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2020-08-01']['studios']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200801StudiosStudioIdSsoConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['sso-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200801StudiosStudioIdSsoConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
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
  const mutationDefaults = getPut20200801StudiosStudioIdSsoConfigurationMutationOptions<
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/stop',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(params)
        ['streaming-sessions'](params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['stop']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationOptions<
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
