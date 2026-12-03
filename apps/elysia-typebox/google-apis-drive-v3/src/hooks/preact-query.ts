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

export function getAboutKey() {
  return ['about'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getChangesKey() {
  return ['changes'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getDrivesKey() {
  return ['drives'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getTeamdrivesKey() {
  return ['teamdrives'] as const
}

export function getAboutQueryKey() {
  return ['about', '/about'] as const
}

export function getAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(options?: Parameters<typeof client.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAboutQueryKey>
  >({
    queryKey: getAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsAppIdQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}', params] as const
}

export function getAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQueryKey>
  >({
    queryKey: getAppsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChangesQueryKey(options: Parameters<typeof client.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes', keyArgs] as const
}

export function getChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(options: Parameters<typeof client.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChangesQueryKey>
  >({
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChangesStartPageTokenQueryKey(
  options?: Parameters<typeof client.changes.startPageToken.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes/startPageToken', keyArgs] as const
}

export function getChangesStartPageTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.startPageToken.get>>['error'], null>,
>(options?: Parameters<typeof client.changes.startPageToken.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.changes.startPageToken.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChangesStartPageTokenQueryKey>
  >({
    queryKey: getChangesStartPageTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.changes.startPageToken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChangesStartPageToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.startPageToken.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangesStartPageTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.startPageToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChangesStartPageTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChangesStartPageToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.startPageToken.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangesStartPageTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.startPageToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChangesStartPageTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChangesWatchMutationKey() {
  return ['changes', '/changes/watch', 'POST'] as const
}

export function getPostChangesWatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changes.watch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.changes.watch.post>[0]
      options: Parameters<typeof client.changes.watch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangesWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changes.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangesWatch<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.changes.watch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.changes.watch.post>[0]
          options: Parameters<typeof client.changes.watch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChangesWatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsStopMutationKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function getPostChannelsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.stop.post>[0]
          options?: Parameters<typeof client.channels.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDrivesQueryKey(options?: Parameters<typeof client.drives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives', keyArgs] as const
}

export function getDrivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(options?: Parameters<typeof client.drives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDrivesQueryKey>
  >({
    queryKey: getDrivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDrivesMutationKey() {
  return ['drives', '/drives', 'POST'] as const
}

export function getPostDrivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.drives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.drives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.drives.post>[0]
      options: Parameters<typeof client.drives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrives<
  TError = Exclude<Awaited<ReturnType<typeof client.drives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.drives.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.drives.post>[0]
          options: Parameters<typeof client.drives.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDrivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDrivesDriveIdQueryKey(
  params: Parameters<typeof client.drives>[0],
  options?: Parameters<ReturnType<typeof client.drives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives/{driveId}', params, keyArgs] as const
}

export function getDrivesDriveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.drives>[0],
  options?: Parameters<ReturnType<typeof client.drives>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDrivesDriveIdQueryKey>
  >({
    queryKey: getDrivesDriveIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .drives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDrivesDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesDriveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDrivesDriveIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrivesDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDrivesDriveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDrivesDriveIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDrivesDriveIdMutationKey() {
  return ['drives', '/drives/{driveId}', 'DELETE'] as const
}

export function getDeleteDrivesDriveIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDrivesDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDrivesDriveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.drives>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.drives>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDrivesDriveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDrivesDriveIdMutationKey() {
  return ['drives', '/drives/{driveId}', 'PATCH'] as const
}

export function getPatchDrivesDriveIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.drives>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDrivesDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDrivesDriveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.drives>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.drives>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDrivesDriveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDrivesDriveIdHideMutationKey() {
  return ['drives', '/drives/{driveId}/hide', 'POST'] as const
}

export function getPostDrivesDriveIdHideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesDriveIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(params).hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrivesDriveIdHide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[0]
          options?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDrivesDriveIdHideMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDrivesDriveIdUnhideMutationKey() {
  return ['drives', '/drives/{driveId}/unhide', 'POST'] as const
}

export function getPostDrivesDriveIdUnhideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesDriveIdUnhideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(params).unhide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrivesDriveIdUnhide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[0]
          options?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDrivesDriveIdUnhideMutationOptions<TError, TOnMutateResult>(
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

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesGenerateIdsQueryKey(
  options?: Parameters<typeof client.files.generateIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/generateIds', keyArgs] as const
}

export function getFilesGenerateIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.files.generateIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.generateIds.get>>['error'], null>,
>(options?: Parameters<typeof client.files.generateIds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.generateIds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesGenerateIdsQueryKey>
  >({
    queryKey: getFilesGenerateIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.generateIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesGenerateIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.files.generateIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.generateIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.generateIds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesGenerateIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.generateIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesGenerateIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesGenerateIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.files.generateIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.generateIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.generateIds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesGenerateIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.generateIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesGenerateIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFilesTrashMutationKey() {
  return ['files', '/files/trash', 'DELETE'] as const
}

export function getDeleteFilesTrashMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.trash.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.trash.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.files.trash.delete>[0]
      options?: Parameters<typeof client.files.trash.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.trash.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesTrash<
  TError = Exclude<Awaited<ReturnType<typeof client.files.trash.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.trash.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.files.trash.delete>[0]
          options?: Parameters<typeof client.files.trash.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesTrashMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}', params, keyArgs] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFilesFileIdMutationKey() {
  return ['files', '/files/{fileId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFilesFileIdMutationKey() {
  return ['files', '/files/{fileId}', 'PATCH'] as const
}

export function getPatchFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdCommentsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/comments', params, keyArgs] as const
}

export function getFilesFileIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCommentsQueryKey>
  >({
    queryKey: getFilesFileIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesFileIdCommentsMutationKey() {
  return ['files', '/files/{fileId}/comments', 'POST'] as const
}

export function getPostFilesFileIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.files>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/comments/{commentId}', params, params2, keyArgs] as const
}

export function getFilesFileIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCommentsCommentIdQueryKey>
  >({
    queryKey: getFilesFileIdCommentsCommentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCommentsCommentIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCommentsCommentIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdCommentsCommentIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).comments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdCommentsCommentIdMutationOptions<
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

export function getPatchFilesFileIdCommentsCommentIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}', 'PATCH'] as const
}

export function getPatchFilesFileIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).comments(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesFileIdCommentsCommentIdMutationOptions<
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

export function getFilesFileIdCommentsCommentIdRepliesQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/comments/{commentId}/replies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getFilesFileIdCommentsCommentIdRepliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesQueryKey>
  >({
    queryKey: getFilesFileIdCommentsCommentIdRepliesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCommentsCommentIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCommentsCommentIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesFileIdCommentsCommentIdRepliesMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies', 'POST'] as const
}

export function getPostFilesFileIdCommentsCommentIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCommentsCommentIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdCommentsCommentIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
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
  const mutationDefaults = getPostFilesFileIdCommentsCommentIdRepliesMutationOptions<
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

export function getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/comments/{commentId}/replies/{replyId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getFilesFileIdCommentsCommentIdRepliesReplyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey>
  >({
    queryKey: getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .replies(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdCommentsCommentIdRepliesReplyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdCommentsCommentIdRepliesReplyIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdCommentsCommentIdRepliesReplyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdCommentsCommentIdRepliesReplyIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies/{replyId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .replies(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdCommentsCommentIdRepliesReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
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

export function getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies/{replyId}', 'PATCH'] as const
}

export function getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(params)
        .comments(params2)
        .replies(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdCommentsCommentIdRepliesReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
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
  const mutationDefaults = getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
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

export function getPostFilesFileIdCopyMutationKey() {
  return ['files', '/files/{fileId}/copy', 'POST'] as const
}

export function getPostFilesFileIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
          options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdCopyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdExportQueryKey(
  params: Parameters<typeof client.files>[0],
  options: Parameters<ReturnType<typeof client.files>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/export', params, keyArgs] as const
}

export function getFilesFileIdExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options: Parameters<ReturnType<typeof client.files>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdExportQueryKey>
  >({
    queryKey: getFilesFileIdExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .export.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.files>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFilesFileIdExportQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.files>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFilesFileIdExportQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesFileIdListLabelsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/listLabels', params, keyArgs] as const
}

export function getFilesFileIdListLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdListLabelsQueryKey>
  >({
    queryKey: getFilesFileIdListLabelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .listLabels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdListLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdListLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdListLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdListLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdListLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdListLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesFileIdModifyLabelsMutationKey() {
  return ['files', '/files/{fileId}/modifyLabels', 'POST'] as const
}

export function getPostFilesFileIdModifyLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdModifyLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).modifyLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdModifyLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdModifyLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdPermissionsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/permissions', params, keyArgs] as const
}

export function getFilesFileIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdPermissionsQueryKey>
  >({
    queryKey: getFilesFileIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesFileIdPermissionsMutationKey() {
  return ['files', '/files/{fileId}/permissions', 'POST'] as const
}

export function getPostFilesFileIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['permissions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.files>['permissions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdPermissionsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdPermissionsPermissionIdQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/permissions/{permissionId}', params, params2, keyArgs] as const
}

export function getFilesFileIdPermissionsPermissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdPermissionsPermissionIdQueryKey>
  >({
    queryKey: getFilesFileIdPermissionsPermissionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .permissions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdPermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdPermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdPermissionsPermissionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdPermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdPermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdPermissionsPermissionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdPermissionsPermissionIdMutationKey() {
  return ['files', '/files/{fileId}/permissions/{permissionId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).permissions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.files>['permissions']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdPermissionsPermissionIdMutationOptions<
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

export function getPatchFilesFileIdPermissionsPermissionIdMutationKey() {
  return ['files', '/files/{fileId}/permissions/{permissionId}', 'PATCH'] as const
}

export function getPatchFilesFileIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).permissions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.files>['permissions']>['patch']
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
  const mutationDefaults = getPatchFilesFileIdPermissionsPermissionIdMutationOptions<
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

export function getFilesFileIdRevisionsQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/revisions', params, keyArgs] as const
}

export function getFilesFileIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdRevisionsQueryKey>
  >({
    queryKey: getFilesFileIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFilesFileIdRevisionsRevisionIdQueryKey(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/revisions/{revisionId}', params, params2, keyArgs] as const
}

export function getFilesFileIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getFilesFileIdRevisionsRevisionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdRevisionsRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdRevisionsRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdRevisionsRevisionIdMutationKey() {
  return ['files', '/files/{fileId}/revisions/{revisionId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).revisions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.files>['revisions']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdRevisionsRevisionIdMutationOptions<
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

export function getPatchFilesFileIdRevisionsRevisionIdMutationKey() {
  return ['files', '/files/{fileId}/revisions/{revisionId}', 'PATCH'] as const
}

export function getPatchFilesFileIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).revisions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  params2: Parameters<ReturnType<typeof client.files>['revisions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesFileIdRevisionsRevisionIdMutationOptions<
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

export function getPostFilesFileIdWatchMutationKey() {
  return ['files', '/files/{fileId}/watch', 'POST'] as const
}

export function getPostFilesFileIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['watch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.files>['watch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdWatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamdrivesQueryKey(options?: Parameters<typeof client.teamdrives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teamdrives', '/teamdrives', keyArgs] as const
}

export function getTeamdrivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.get>>['error'], null>,
>(options?: Parameters<typeof client.teamdrives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamdrivesQueryKey>
  >({
    queryKey: getTeamdrivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teamdrives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamdrives<
  TData = Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamdrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teamdrives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamdrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamdrives<
  TData = Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamdrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teamdrives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamdrivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamdrivesMutationKey() {
  return ['teamdrives', '/teamdrives', 'POST'] as const
}

export function getPostTeamdrivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teamdrives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teamdrives.post>[0]
      options: Parameters<typeof client.teamdrives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamdrivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamdrives<
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teamdrives.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teamdrives.post>[0]
          options: Parameters<typeof client.teamdrives.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamdrivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamdrivesTeamDriveIdQueryKey(
  params: Parameters<typeof client.teamdrives>[0],
  options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teamdrives', '/teamdrives/{teamDriveId}', params, keyArgs] as const
}

export function getTeamdrivesTeamDriveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teamdrives>[0],
  options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamdrivesTeamDriveIdQueryKey>
  >({
    queryKey: getTeamdrivesTeamDriveIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teamdrives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamdrivesTeamDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teamdrives>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamdrivesTeamDriveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamdrivesTeamDriveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamdrivesTeamDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teamdrives>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamdrivesTeamDriveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamdrivesTeamDriveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTeamdrivesTeamDriveIdMutationKey() {
  return ['teamdrives', '/teamdrives/{teamDriveId}', 'DELETE'] as const
}

export function getDeleteTeamdrivesTeamDriveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teamdrives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamdrivesTeamDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamdrivesTeamDriveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teamdrives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamdrivesTeamDriveIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTeamdrivesTeamDriveIdMutationKey() {
  return ['teamdrives', '/teamdrives/{teamDriveId}', 'PATCH'] as const
}

export function getPatchTeamdrivesTeamDriveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teamdrives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teamdrives>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.teamdrives>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTeamdrivesTeamDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTeamdrivesTeamDriveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teamdrives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teamdrives>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.teamdrives>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTeamdrivesTeamDriveIdMutationOptions<TError, TOnMutateResult>(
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
