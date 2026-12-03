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

export function getAuthKey() {
  return ['auth'] as const
}

export function getBackdropsKey() {
  return ['backdrops'] as const
}

export function getCollectionKey() {
  return ['collection'] as const
}

export function getDiscoverKey() {
  return ['discover'] as const
}

export function getGenresKey() {
  return ['genres'] as const
}

export function getIssueKey() {
  return ['issue'] as const
}

export function getIssueCommentKey() {
  return ['issueComment'] as const
}

export function getKeywordKey() {
  return ['keyword'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getMovieKey() {
  return ['movie'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getPersonKey() {
  return ['person'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getRequestKey() {
  return ['request'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getServiceKey() {
  return ['service'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getStudioKey() {
  return ['studio'] as const
}

export function getTvKey() {
  return ['tv'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getWatchprovidersKey() {
  return ['watchproviders'] as const
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatusAppdataQueryKey() {
  return ['status', '/status/appdata'] as const
}

export function getStatusAppdataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.appdata.get>>['error'], null>,
>(options?: Parameters<typeof client.status.appdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusAppdataQueryKey>
  >({
    queryKey: getStatusAppdataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.appdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatusAppdata<
  TData = Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.appdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusAppdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.appdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusAppdataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusAppdata<
  TData = Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.appdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusAppdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.appdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusAppdataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsMainQueryKey() {
  return ['settings', '/settings/main'] as const
}

export function getSettingsMainQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.main.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsMainQueryKey>
  >({
    queryKey: getSettingsMainQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.main.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsMain<
  TData = Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.main.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsMainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsMain<
  TData = Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.main.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsMainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsMainMutationKey() {
  return ['settings', '/settings/main', 'POST'] as const
}

export function getPostSettingsMainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.main.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.main.post>[0]
      options?: Parameters<typeof client.settings.main.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsMainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.main.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsMain<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.main.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.main.post>[0]
          options?: Parameters<typeof client.settings.main.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsMainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsMainRegenerateMutationKey() {
  return ['settings', '/settings/main/regenerate', 'POST'] as const
}

export function getPostSettingsMainRegenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.regenerate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.main.regenerate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.settings.main.regenerate.post>[0]
      options?: Parameters<typeof client.settings.main.regenerate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsMainRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.main.regenerate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsMainRegenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.regenerate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.main.regenerate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.settings.main.regenerate.post>[0]
          options?: Parameters<typeof client.settings.main.regenerate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsMainRegenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsPlexQueryKey() {
  return ['settings', '/settings/plex'] as const
}

export function getSettingsPlexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.plex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPlexQueryKey>
  >({
    queryKey: getSettingsPlexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.plex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPlex<
  TData = Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPlexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPlex<
  TData = Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPlexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsPlexMutationKey() {
  return ['settings', '/settings/plex', 'POST'] as const
}

export function getPostSettingsPlexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.plex.post>[0]
      options?: Parameters<typeof client.settings.plex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsPlexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.plex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsPlex<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.plex.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.plex.post>[0]
          options?: Parameters<typeof client.settings.plex.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsPlexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsPlexLibraryQueryKey(
  options?: Parameters<typeof client.settings.plex.library.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/plex/library', keyArgs] as const
}

export function getSettingsPlexLibraryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.library.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.library.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.plex.library.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.library.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPlexLibraryQueryKey>
  >({
    queryKey: getSettingsPlexLibraryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.plex.library.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPlexLibrary<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.library.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.library.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.library.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexLibraryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.library.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPlexLibraryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPlexLibrary<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.library.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.library.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.library.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexLibraryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.library.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPlexLibraryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsPlexSyncQueryKey() {
  return ['settings', '/settings/plex/sync'] as const
}

export function getSettingsPlexSyncQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.plex.sync.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.sync.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPlexSyncQueryKey>
  >({
    queryKey: getSettingsPlexSyncQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.plex.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPlexSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.plex.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPlexSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPlexSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.plex.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPlexSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsPlexSyncMutationKey() {
  return ['settings', '/settings/plex/sync', 'POST'] as const
}

export function getPostSettingsPlexSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.plex.sync.post>[0]
      options?: Parameters<typeof client.settings.plex.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsPlexSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.plex.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsPlexSync<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.sync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.plex.sync.post>[0]
          options?: Parameters<typeof client.settings.plex.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsPlexSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsPlexDevicesServersQueryKey() {
  return ['settings', '/settings/plex/devices/servers'] as const
}

export function getSettingsPlexDevicesServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.plex.devices.servers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPlexDevicesServersQueryKey>
  >({
    queryKey: getSettingsPlexDevicesServersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.plex.devices.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPlexDevicesServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexDevicesServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.devices.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPlexDevicesServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPlexDevicesServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexDevicesServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.devices.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPlexDevicesServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsPlexUsersQueryKey() {
  return ['settings', '/settings/plex/users'] as const
}

export function getSettingsPlexUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.users.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.plex.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.plex.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPlexUsersQueryKey>
  >({
    queryKey: getSettingsPlexUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.plex.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPlexUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPlexUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPlexUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.plex.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPlexUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPlexUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsTautulliQueryKey() {
  return ['settings', '/settings/tautulli'] as const
}

export function getSettingsTautulliQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.tautulli.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.tautulli.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.tautulli.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTautulliQueryKey>
  >({
    queryKey: getSettingsTautulliQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.tautulli.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsTautulli<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.tautulli.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.tautulli.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTautulliQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.tautulli.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsTautulliQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsTautulli<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.tautulli.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.tautulli.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTautulliQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.tautulli.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsTautulliQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsTautulliMutationKey() {
  return ['settings', '/settings/tautulli', 'POST'] as const
}

export function getPostSettingsTautulliMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.tautulli.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.tautulli.post>[0]
      options?: Parameters<typeof client.settings.tautulli.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsTautulliMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.tautulli.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsTautulli<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.tautulli.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.tautulli.post>[0]
          options?: Parameters<typeof client.settings.tautulli.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsTautulliMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsRadarrQueryKey() {
  return ['settings', '/settings/radarr'] as const
}

export function getSettingsRadarrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.radarr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsRadarrQueryKey>
  >({
    queryKey: getSettingsRadarrQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.radarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsRadarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsRadarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsRadarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsRadarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsRadarrMutationKey() {
  return ['settings', '/settings/radarr', 'POST'] as const
}

export function getPostSettingsRadarrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.radarr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.radarr.post>[0]
      options?: Parameters<typeof client.settings.radarr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsRadarrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.radarr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsRadarr<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.radarr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.radarr.post>[0]
          options?: Parameters<typeof client.settings.radarr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsRadarrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsRadarrTestMutationKey() {
  return ['settings', '/settings/radarr/test', 'POST'] as const
}

export function getPostSettingsRadarrTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.radarr.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.radarr.test.post>[0]
      options?: Parameters<typeof client.settings.radarr.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsRadarrTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.radarr.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsRadarrTest<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.radarr.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.radarr.test.post>[0]
          options?: Parameters<typeof client.settings.radarr.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsRadarrTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSettingsRadarrRadarrIdMutationKey() {
  return ['settings', '/settings/radarr/{radarrId}', 'PUT'] as const
}

export function getPutSettingsRadarrRadarrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.radarr>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.radarr>['put']>[0]
      options?: Parameters<ReturnType<typeof client.settings.radarr>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsRadarrRadarrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.radarr(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsRadarrRadarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.radarr>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.radarr>['put']>[0]
          options?: Parameters<ReturnType<typeof client.settings.radarr>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsRadarrRadarrIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSettingsRadarrRadarrIdMutationKey() {
  return ['settings', '/settings/radarr/{radarrId}', 'DELETE'] as const
}

export function getDeleteSettingsRadarrRadarrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.radarr>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.radarr>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.settings.radarr>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsRadarrRadarrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.radarr(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsRadarrRadarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.radarr>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.radarr>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.settings.radarr>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsRadarrRadarrIdMutationOptions<TError, TOnMutateResult>(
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

export function getSettingsRadarrRadarrIdProfilesQueryKey(
  params: Parameters<typeof client.settings.radarr>[0],
) {
  return ['settings', '/settings/radarr/{radarrId}/profiles', params] as const
}

export function getSettingsRadarrRadarrIdProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.radarr>[0],
  options?: Parameters<ReturnType<typeof client.settings.radarr>['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsRadarrRadarrIdProfilesQueryKey>
  >({
    queryKey: getSettingsRadarrRadarrIdProfilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .radarr(params)
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsRadarrRadarrIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.radarr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsRadarrRadarrIdProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.radarr>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsRadarrRadarrIdProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsRadarrRadarrIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.radarr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsRadarrRadarrIdProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.radarr>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsRadarrRadarrIdProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSettingsSonarrQueryKey() {
  return ['settings', '/settings/sonarr'] as const
}

export function getSettingsSonarrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.sonarr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsSonarrQueryKey>
  >({
    queryKey: getSettingsSonarrQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.sonarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsSonarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsSonarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsSonarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsSonarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsSonarrMutationKey() {
  return ['settings', '/settings/sonarr', 'POST'] as const
}

export function getPostSettingsSonarrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.sonarr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.sonarr.post>[0]
      options?: Parameters<typeof client.settings.sonarr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsSonarrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.sonarr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsSonarr<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.sonarr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.sonarr.post>[0]
          options?: Parameters<typeof client.settings.sonarr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsSonarrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsSonarrTestMutationKey() {
  return ['settings', '/settings/sonarr/test', 'POST'] as const
}

export function getPostSettingsSonarrTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.sonarr.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.sonarr.test.post>[0]
      options?: Parameters<typeof client.settings.sonarr.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsSonarrTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.sonarr.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsSonarrTest<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.sonarr.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.sonarr.test.post>[0]
          options?: Parameters<typeof client.settings.sonarr.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsSonarrTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSettingsSonarrSonarrIdMutationKey() {
  return ['settings', '/settings/sonarr/{sonarrId}', 'PUT'] as const
}

export function getPutSettingsSonarrSonarrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.sonarr>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.sonarr>['put']>[0]
      options?: Parameters<ReturnType<typeof client.settings.sonarr>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsSonarrSonarrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.sonarr(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsSonarrSonarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.sonarr>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.sonarr>['put']>[0]
          options?: Parameters<ReturnType<typeof client.settings.sonarr>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsSonarrSonarrIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSettingsSonarrSonarrIdMutationKey() {
  return ['settings', '/settings/sonarr/{sonarrId}', 'DELETE'] as const
}

export function getDeleteSettingsSonarrSonarrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.sonarr>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.sonarr>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.settings.sonarr>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsSonarrSonarrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.sonarr(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsSonarrSonarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.sonarr>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.sonarr>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.settings.sonarr>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsSonarrSonarrIdMutationOptions<TError, TOnMutateResult>(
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

export function getSettingsPublicQueryKey() {
  return ['settings', '/settings/public'] as const
}

export function getSettingsPublicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.public.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPublicQueryKey>
  >({
    queryKey: getSettingsPublicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsInitializeMutationKey() {
  return ['settings', '/settings/initialize', 'POST'] as const
}

export function getPostSettingsInitializeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.initialize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.initialize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.settings.initialize.post>[0]
      options?: Parameters<typeof client.settings.initialize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsInitialize<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.initialize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.initialize.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.settings.initialize.post>[0]
          options?: Parameters<typeof client.settings.initialize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsInitializeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsJobsQueryKey() {
  return ['settings', '/settings/jobs'] as const
}

export function getSettingsJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsJobsQueryKey>
  >({
    queryKey: getSettingsJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsJobsJobIdRunMutationKey() {
  return ['settings', '/settings/jobs/{jobId}/run', 'POST'] as const
}

export function getPostSettingsJobsJobIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.jobs>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.jobs>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsJobsJobIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.jobs(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsJobsJobIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.jobs>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings.jobs>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsJobsJobIdRunMutationOptions<TError, TOnMutateResult>(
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

export function getPostSettingsJobsJobIdCancelMutationKey() {
  return ['settings', '/settings/jobs/{jobId}/cancel', 'POST'] as const
}

export function getPostSettingsJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.jobs>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings.jobs>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostSettingsJobsJobIdScheduleMutationKey() {
  return ['settings', '/settings/jobs/{jobId}/schedule', 'POST'] as const
}

export function getPostSettingsJobsJobIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.jobs>['schedule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.jobs>['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsJobsJobIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.jobs(params).schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsJobsJobIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['schedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.jobs>['schedule']['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings.jobs>['schedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsJobsJobIdScheduleMutationOptions<TError, TOnMutateResult>(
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

export function getSettingsCacheQueryKey() {
  return ['settings', '/settings/cache'] as const
}

export function getSettingsCacheQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.cache.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.cache.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsCacheQueryKey>
  >({
    queryKey: getSettingsCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsCache<
  TData = Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsCache<
  TData = Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsCacheCacheIdFlushMutationKey() {
  return ['settings', '/settings/cache/{cacheId}/flush', 'POST'] as const
}

export function getPostSettingsCacheCacheIdFlushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.cache>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.cache>['flush']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.cache>['flush']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsCacheCacheIdFlushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.cache(params).flush.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsCacheCacheIdFlush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.cache>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.cache>['flush']['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings.cache>['flush']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsCacheCacheIdFlushMutationOptions<TError, TOnMutateResult>(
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

export function getSettingsLogsQueryKey(options?: Parameters<typeof client.settings.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/logs', keyArgs] as const
}

export function getSettingsLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsLogsQueryKey>
  >({
    queryKey: getSettingsLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsNotificationsEmailQueryKey() {
  return ['settings', '/settings/notifications/email'] as const
}

export function getSettingsNotificationsEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.email.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsEmailQueryKey>
  >({
    queryKey: getSettingsNotificationsEmailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsNotificationsEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsNotificationsEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsNotificationsEmailMutationKey() {
  return ['settings', '/settings/notifications/email', 'POST'] as const
}

export function getPostSettingsNotificationsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.email.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.email.post>[0]
      options?: Parameters<typeof client.settings.notifications.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.email.post>[0]
          options?: Parameters<typeof client.settings.notifications.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsEmailMutationOptions<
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

export function getPostSettingsNotificationsEmailTestMutationKey() {
  return ['settings', '/settings/notifications/email/test', 'POST'] as const
}

export function getPostSettingsNotificationsEmailTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.email.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.email.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.email.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsEmailTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.email.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsEmailTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.email.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.email.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.email.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsEmailTestMutationOptions<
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

export function getSettingsNotificationsDiscordQueryKey() {
  return ['settings', '/settings/notifications/discord'] as const
}

export function getSettingsNotificationsDiscordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.discord.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsDiscordQueryKey>
  >({
    queryKey: getSettingsNotificationsDiscordQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.discord.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsDiscord<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsDiscordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.discord.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsDiscordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsDiscord<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsDiscordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.discord.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsDiscordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsDiscordMutationKey() {
  return ['settings', '/settings/notifications/discord', 'POST'] as const
}

export function getPostSettingsNotificationsDiscordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.discord.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.discord.post>[0]
      options?: Parameters<typeof client.settings.notifications.discord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsDiscordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.discord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.discord.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.discord.post>[0]
          options?: Parameters<typeof client.settings.notifications.discord.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsDiscordMutationOptions<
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

export function getPostSettingsNotificationsDiscordTestMutationKey() {
  return ['settings', '/settings/notifications/discord/test', 'POST'] as const
}

export function getPostSettingsNotificationsDiscordTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.discord.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.discord.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.discord.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsDiscordTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.discord.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsDiscordTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.discord.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.discord.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.discord.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsDiscordTestMutationOptions<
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

export function getSettingsNotificationsLunaseaQueryKey() {
  return ['settings', '/settings/notifications/lunasea'] as const
}

export function getSettingsNotificationsLunaseaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.lunasea.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsLunaseaQueryKey>
  >({
    queryKey: getSettingsNotificationsLunaseaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.lunasea.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsLunasea<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsLunaseaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.lunasea.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsLunaseaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsLunasea<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsLunaseaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.lunasea.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsLunaseaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsLunaseaMutationKey() {
  return ['settings', '/settings/notifications/lunasea', 'POST'] as const
}

export function getPostSettingsNotificationsLunaseaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.lunasea.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.lunasea.post>[0]
      options?: Parameters<typeof client.settings.notifications.lunasea.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsLunaseaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.lunasea.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsLunasea<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.lunasea.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.lunasea.post>[0]
          options?: Parameters<typeof client.settings.notifications.lunasea.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsLunaseaMutationOptions<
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

export function getPostSettingsNotificationsLunaseaTestMutationKey() {
  return ['settings', '/settings/notifications/lunasea/test', 'POST'] as const
}

export function getPostSettingsNotificationsLunaseaTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.lunasea.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.lunasea.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.lunasea.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsLunaseaTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.lunasea.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsLunaseaTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.lunasea.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.lunasea.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.lunasea.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsLunaseaTestMutationOptions<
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

export function getSettingsNotificationsPushbulletQueryKey() {
  return ['settings', '/settings/notifications/pushbullet'] as const
}

export function getSettingsNotificationsPushbulletQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.pushbullet.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsPushbulletQueryKey>
  >({
    queryKey: getSettingsNotificationsPushbulletQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.pushbullet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsPushbullet<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushbulletQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushbullet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsPushbulletQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsPushbullet<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushbulletQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushbullet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsPushbulletQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsPushbulletMutationKey() {
  return ['settings', '/settings/notifications/pushbullet', 'POST'] as const
}

export function getPostSettingsNotificationsPushbulletMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushbullet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.pushbullet.post>[0]
      options?: Parameters<typeof client.settings.notifications.pushbullet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsPushbulletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.pushbullet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsPushbullet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushbullet.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.pushbullet.post>[0]
          options?: Parameters<typeof client.settings.notifications.pushbullet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsPushbulletMutationOptions<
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

export function getPostSettingsNotificationsPushbulletTestMutationKey() {
  return ['settings', '/settings/notifications/pushbullet/test', 'POST'] as const
}

export function getPostSettingsNotificationsPushbulletTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushbullet.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.pushbullet.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.pushbullet.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsPushbulletTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.pushbullet.test.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsPushbulletTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushbullet.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.pushbullet.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.pushbullet.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsPushbulletTestMutationOptions<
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

export function getSettingsNotificationsPushoverQueryKey() {
  return ['settings', '/settings/notifications/pushover'] as const
}

export function getSettingsNotificationsPushoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.pushover.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsPushoverQueryKey>
  >({
    queryKey: getSettingsNotificationsPushoverQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.pushover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsPushover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsPushoverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsPushover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsPushoverQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsPushoverMutationKey() {
  return ['settings', '/settings/notifications/pushover', 'POST'] as const
}

export function getPostSettingsNotificationsPushoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushover.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.pushover.post>[0]
      options?: Parameters<typeof client.settings.notifications.pushover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsPushoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.pushover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsPushover<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.pushover.post>[0]
          options?: Parameters<typeof client.settings.notifications.pushover.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsPushoverMutationOptions<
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

export function getPostSettingsNotificationsPushoverTestMutationKey() {
  return ['settings', '/settings/notifications/pushover/test', 'POST'] as const
}

export function getPostSettingsNotificationsPushoverTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushover.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.pushover.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.pushover.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsPushoverTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.pushover.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsPushoverTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.pushover.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.pushover.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsPushoverTestMutationOptions<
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

export function getSettingsNotificationsPushoverSoundsQueryKey(
  options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/notifications/pushover/sounds', keyArgs] as const
}

export function getSettingsNotificationsPushoverSoundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsPushoverSoundsQueryKey>
  >({
    queryKey: getSettingsNotificationsPushoverSoundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.pushover.sounds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsPushoverSounds<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushoverSoundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSettingsNotificationsPushoverSoundsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsPushoverSounds<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsPushoverSoundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsPushoverSoundsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSettingsNotificationsGotifyQueryKey() {
  return ['settings', '/settings/notifications/gotify'] as const
}

export function getSettingsNotificationsGotifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.gotify.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsGotifyQueryKey>
  >({
    queryKey: getSettingsNotificationsGotifyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.gotify.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsGotify<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsGotifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.gotify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsGotifyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsGotify<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsGotifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.gotify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsGotifyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsGotifyMutationKey() {
  return ['settings', '/settings/notifications/gotify', 'POST'] as const
}

export function getPostSettingsNotificationsGotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.gotify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.gotify.post>[0]
      options?: Parameters<typeof client.settings.notifications.gotify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsGotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.gotify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsGotify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.gotify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.gotify.post>[0]
          options?: Parameters<typeof client.settings.notifications.gotify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsGotifyMutationOptions<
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

export function getPostSettingsNotificationsGotifyTestMutationKey() {
  return ['settings', '/settings/notifications/gotify/test', 'POST'] as const
}

export function getPostSettingsNotificationsGotifyTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.gotify.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.gotify.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.gotify.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsGotifyTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.gotify.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsGotifyTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.gotify.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.gotify.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.gotify.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsGotifyTestMutationOptions<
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

export function getSettingsNotificationsSlackQueryKey() {
  return ['settings', '/settings/notifications/slack'] as const
}

export function getSettingsNotificationsSlackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.slack.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsSlackQueryKey>
  >({
    queryKey: getSettingsNotificationsSlackQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.slack.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsSlackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsNotificationsSlackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsSlackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsNotificationsSlackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsNotificationsSlackMutationKey() {
  return ['settings', '/settings/notifications/slack', 'POST'] as const
}

export function getPostSettingsNotificationsSlackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.slack.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.slack.post>[0]
      options?: Parameters<typeof client.settings.notifications.slack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsSlackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.slack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.slack.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.slack.post>[0]
          options?: Parameters<typeof client.settings.notifications.slack.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsSlackMutationOptions<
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

export function getPostSettingsNotificationsSlackTestMutationKey() {
  return ['settings', '/settings/notifications/slack/test', 'POST'] as const
}

export function getPostSettingsNotificationsSlackTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.slack.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.slack.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.slack.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsSlackTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.slack.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsSlackTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.slack.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.slack.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.slack.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsSlackTestMutationOptions<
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

export function getSettingsNotificationsTelegramQueryKey() {
  return ['settings', '/settings/notifications/telegram'] as const
}

export function getSettingsNotificationsTelegramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.telegram.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsTelegramQueryKey>
  >({
    queryKey: getSettingsNotificationsTelegramQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.telegram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsTelegram<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsTelegramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.telegram.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsTelegramQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsTelegram<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsTelegramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.telegram.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsTelegramQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsTelegramMutationKey() {
  return ['settings', '/settings/notifications/telegram', 'POST'] as const
}

export function getPostSettingsNotificationsTelegramMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.telegram.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.telegram.post>[0]
      options?: Parameters<typeof client.settings.notifications.telegram.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsTelegramMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.telegram.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsTelegram<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.telegram.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.telegram.post>[0]
          options?: Parameters<typeof client.settings.notifications.telegram.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsTelegramMutationOptions<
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

export function getPostSettingsNotificationsTelegramTestMutationKey() {
  return ['settings', '/settings/notifications/telegram/test', 'POST'] as const
}

export function getPostSettingsNotificationsTelegramTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.telegram.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.telegram.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.telegram.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsTelegramTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.telegram.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsTelegramTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.telegram.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.telegram.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.telegram.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsTelegramTestMutationOptions<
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

export function getSettingsNotificationsWebpushQueryKey() {
  return ['settings', '/settings/notifications/webpush'] as const
}

export function getSettingsNotificationsWebpushQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.webpush.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsWebpushQueryKey>
  >({
    queryKey: getSettingsNotificationsWebpushQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.webpush.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsWebpush<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsWebpushQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webpush.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsWebpushQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsWebpush<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsWebpushQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webpush.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsWebpushQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsWebpushMutationKey() {
  return ['settings', '/settings/notifications/webpush', 'POST'] as const
}

export function getPostSettingsNotificationsWebpushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webpush.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.webpush.post>[0]
      options?: Parameters<typeof client.settings.notifications.webpush.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsWebpushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.webpush.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsWebpush<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webpush.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.webpush.post>[0]
          options?: Parameters<typeof client.settings.notifications.webpush.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsWebpushMutationOptions<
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

export function getPostSettingsNotificationsWebpushTestMutationKey() {
  return ['settings', '/settings/notifications/webpush/test', 'POST'] as const
}

export function getPostSettingsNotificationsWebpushTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webpush.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.webpush.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.webpush.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsWebpushTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.webpush.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsWebpushTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webpush.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.webpush.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.webpush.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsWebpushTestMutationOptions<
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

export function getSettingsNotificationsWebhookQueryKey() {
  return ['settings', '/settings/notifications/webhook'] as const
}

export function getSettingsNotificationsWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.notifications.webhook.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsNotificationsWebhookQueryKey>
  >({
    queryKey: getSettingsNotificationsWebhookQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.notifications.webhook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsNotificationsWebhook<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsNotificationsWebhookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsNotificationsWebhook<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsNotificationsWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsNotificationsWebhookQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsNotificationsWebhookMutationKey() {
  return ['settings', '/settings/notifications/webhook', 'POST'] as const
}

export function getPostSettingsNotificationsWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.webhook.post>[0]
      options?: Parameters<typeof client.settings.notifications.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webhook.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.webhook.post>[0]
          options?: Parameters<typeof client.settings.notifications.webhook.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsWebhookMutationOptions<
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

export function getPostSettingsNotificationsWebhookTestMutationKey() {
  return ['settings', '/settings/notifications/webhook/test', 'POST'] as const
}

export function getPostSettingsNotificationsWebhookTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.notifications.webhook.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.notifications.webhook.test.post>[0]
      options?: Parameters<typeof client.settings.notifications.webhook.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsNotificationsWebhookTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.notifications.webhook.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsNotificationsWebhookTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.notifications.webhook.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.notifications.webhook.test.post>[0]
          options?: Parameters<typeof client.settings.notifications.webhook.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsNotificationsWebhookTestMutationOptions<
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

export function getSettingsDiscoverQueryKey() {
  return ['settings', '/settings/discover'] as const
}

export function getSettingsDiscoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.discover.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.discover.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsDiscoverQueryKey>
  >({
    queryKey: getSettingsDiscoverQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.discover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsDiscover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.discover.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsDiscoverQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsDiscover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.discover.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsDiscoverQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsDiscoverMutationKey() {
  return ['settings', '/settings/discover', 'POST'] as const
}

export function getPostSettingsDiscoverMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.discover.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.discover.post>[0]
      options?: Parameters<typeof client.settings.discover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.discover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsDiscover<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.discover.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.discover.post>[0]
          options?: Parameters<typeof client.settings.discover.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsDiscoverMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSettingsDiscoverSliderIdMutationKey() {
  return ['settings', '/settings/discover/{sliderId}', 'PUT'] as const
}

export function getPutSettingsDiscoverSliderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.discover>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.discover>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.discover>['put']>[0]
      options?: Parameters<ReturnType<typeof client.settings.discover>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsDiscoverSliderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.discover(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsDiscoverSliderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.discover>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.discover>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.discover>['put']>[0]
          options?: Parameters<ReturnType<typeof client.settings.discover>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsDiscoverSliderIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSettingsDiscoverSliderIdMutationKey() {
  return ['settings', '/settings/discover/{sliderId}', 'DELETE'] as const
}

export function getDeleteSettingsDiscoverSliderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.discover>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.discover>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.discover>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.settings.discover>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsDiscoverSliderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.discover(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsDiscoverSliderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.discover>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.discover>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.discover>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.settings.discover>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsDiscoverSliderIdMutationOptions<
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

export function getPostSettingsDiscoverAddMutationKey() {
  return ['settings', '/settings/discover/add', 'POST'] as const
}

export function getPostSettingsDiscoverAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.discover.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.discover.add.post>[0]
      options?: Parameters<typeof client.settings.discover.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsDiscoverAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.discover.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsDiscoverAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.discover.add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.discover.add.post>[0]
          options?: Parameters<typeof client.settings.discover.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsDiscoverAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsDiscoverResetQueryKey() {
  return ['settings', '/settings/discover/reset'] as const
}

export function getSettingsDiscoverResetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.reset.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.discover.reset.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsDiscoverResetQueryKey>
  >({
    queryKey: getSettingsDiscoverResetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.discover.reset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsDiscoverReset<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.reset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDiscoverResetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.reset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsDiscoverResetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsDiscoverReset<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.reset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDiscoverResetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.reset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsDiscoverResetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsAboutQueryKey() {
  return ['settings', '/settings/about'] as const
}

export function getSettingsAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.about.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsAboutQueryKey>
  >({
    queryKey: getSettingsAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsAbout<
  TData = Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsAbout<
  TData = Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthMeQueryKey() {
  return ['auth', '/auth/me'] as const
}

export function getAuthMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.me.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthMeQueryKey>
  >({
    queryKey: getAuthMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthPlexMutationKey() {
  return ['auth', '/auth/plex', 'POST'] as const
}

export function getPostAuthPlexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.plex.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.plex.post>[0]
      options?: Parameters<typeof client.auth.plex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPlexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.plex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPlex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.plex.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.plex.post>[0]
          options?: Parameters<typeof client.auth.plex.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthPlexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLocalMutationKey() {
  return ['auth', '/auth/local', 'POST'] as const
}

export function getPostAuthLocalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.local.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.local.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.local.post>[0]
      options?: Parameters<typeof client.auth.local.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLocalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.local.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLocal<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.local.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.local.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.local.post>[0]
          options?: Parameters<typeof client.auth.local.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLocalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLogoutMutationKey() {
  return ['auth', '/auth/logout', 'POST'] as const
}

export function getPostAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.logout.post>[0]
      options?: Parameters<typeof client.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.logout.post>[0]
          options?: Parameters<typeof client.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthResetPasswordMutationKey() {
  return ['auth', '/auth/reset-password', 'POST'] as const
}

export function getPostAuthResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['reset-password']['post']>[0]
      options?: Parameters<(typeof client.auth)['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth)['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.auth)['reset-password']['post']>[0]
          options?: Parameters<(typeof client.auth)['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthResetPasswordGuidMutationKey() {
  return ['auth', '/auth/reset-password/{guid}', 'POST'] as const
}

export function getPostAuthResetPasswordGuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['reset-password']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.auth)['reset-password']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['reset-password']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.auth)['reset-password']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.auth)['reset-password']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetPasswordGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['reset-password'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthResetPasswordGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['reset-password']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.auth)['reset-password']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.auth)['reset-password']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.auth)['reset-password']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.auth)['reset-password']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthResetPasswordGuidMutationOptions<TError, TOnMutateResult>(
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

export function getUserQueryKey(options?: Parameters<typeof client.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user', keyArgs] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.put>[0]
          options?: Parameters<typeof client.user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.post>[0]
          options?: Parameters<typeof client.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserImportFromPlexMutationKey() {
  return ['user', '/user/import-from-plex', 'POST'] as const
}

export function getPostUserImportFromPlexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['import-from-plex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['import-from-plex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.user)['import-from-plex']['post']>[0]
      options?: Parameters<(typeof client.user)['import-from-plex']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserImportFromPlexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['import-from-plex'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserImportFromPlex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['import-from-plex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user)['import-from-plex']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.user)['import-from-plex']['post']>[0]
          options?: Parameters<(typeof client.user)['import-from-plex']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserImportFromPlexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserRegisterPushSubscriptionMutationKey() {
  return ['user', '/user/registerPushSubscription', 'POST'] as const
}

export function getPostUserRegisterPushSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.registerPushSubscription.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.registerPushSubscription.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.registerPushSubscription.post>[0]
      options?: Parameters<typeof client.user.registerPushSubscription.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserRegisterPushSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.registerPushSubscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserRegisterPushSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.registerPushSubscription.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.registerPushSubscription.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.registerPushSubscription.post>[0]
          options?: Parameters<typeof client.user.registerPushSubscription.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserRegisterPushSubscriptionMutationOptions<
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

export function getUserUserIdPushSubscriptionsQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}/pushSubscriptions', params] as const
}

export function getUserUserIdPushSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['pushSubscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdPushSubscriptionsQueryKey>
  >({
    queryKey: getUserUserIdPushSubscriptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .pushSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdPushSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPushSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['pushSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdPushSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdPushSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPushSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['pushSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdPushSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserUserIdPushSubscriptionEndpointQueryKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
) {
  return ['user', '/user/{userId}/pushSubscription/{endpoint}', params, params2] as const
}

export function getUserUserIdPushSubscriptionEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdPushSubscriptionEndpointQueryKey>
  >({
    queryKey: getUserUserIdPushSubscriptionEndpointQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .pushSubscription(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdPushSubscriptionEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPushSubscriptionEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdPushSubscriptionEndpointQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdPushSubscriptionEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPushSubscriptionEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdPushSubscriptionEndpointQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserUserIdPushSubscriptionEndpointMutationKey() {
  return ['user', '/user/{userId}/pushSubscription/{endpoint}', 'DELETE'] as const
}

export function getDeleteUserUserIdPushSubscriptionEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserUserIdPushSubscriptionEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .user(params)
        .pushSubscription(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserUserIdPushSubscriptionEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']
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
  const mutationDefaults = getDeleteUserUserIdPushSubscriptionEndpointMutationOptions<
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

export function getUserUserIdQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}', params] as const
}

export function getUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdQueryKey>
  >({
    queryKey: getUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserUserIdMutationKey() {
  return ['user', '/user/{userId}', 'PUT'] as const
}

export function getPutUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['put']>[0]
          options?: Parameters<ReturnType<typeof client.user>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserUserIdMutationKey() {
  return ['user', '/user/{userId}', 'DELETE'] as const
}

export function getDeleteUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserUserIdRequestsQueryKey(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/requests', params, keyArgs] as const
}

export function getUserUserIdRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdRequestsQueryKey>
  >({
    queryKey: getUserUserIdRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdRequestsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdRequestsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserUserIdQuotaQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}/quota', params] as const
}

export function getUserUserIdQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdQuotaQueryKey>
  >({
    queryKey: getUserUserIdQuotaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .quota.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdQuotaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserIdQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdQuotaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserUserIdWatchlistQueryKey(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/watchlist', params, keyArgs] as const
}

export function getUserUserIdWatchlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdWatchlistQueryKey>
  >({
    queryKey: getUserUserIdWatchlistQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .watchlist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdWatchlist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdWatchlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdWatchlistQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdWatchlist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdWatchlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdWatchlistQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserUserIdSettingsMainQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}/settings/main', params] as const
}

export function getUserUserIdSettingsMainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['settings']['main']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdSettingsMainQueryKey>
  >({
    queryKey: getUserUserIdSettingsMainQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .settings.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdSettingsMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdSettingsMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdSettingsMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsMainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['main']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdSettingsMainQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserUserIdSettingsMainMutationKey() {
  return ['user', '/user/{userId}/settings/main', 'POST'] as const
}

export function getPostUserUserIdSettingsMainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['settings']['main']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['settings']['main']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdSettingsMainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).settings.main.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdSettingsMain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['settings']['main']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['settings']['main']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdSettingsMainMutationOptions<TError, TOnMutateResult>(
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

export function getUserUserIdSettingsPasswordQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}/settings/password', params] as const
}

export function getUserUserIdSettingsPasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['settings']['password']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdSettingsPasswordQueryKey>
  >({
    queryKey: getUserUserIdSettingsPasswordQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .settings.password.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdSettingsPassword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsPasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdSettingsPasswordQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdSettingsPassword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsPasswordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['password']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdSettingsPasswordQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserUserIdSettingsPasswordMutationKey() {
  return ['user', '/user/{userId}/settings/password', 'POST'] as const
}

export function getPostUserUserIdSettingsPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['settings']['password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['settings']['password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdSettingsPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).settings.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdSettingsPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['settings']['password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['settings']['password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdSettingsPasswordMutationOptions<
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

export function getUserUserIdSettingsNotificationsQueryKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/settings/notifications', params] as const
}

export function getUserUserIdSettingsNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdSettingsNotificationsQueryKey>
  >({
    queryKey: getUserUserIdSettingsNotificationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .settings.notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdSettingsNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdSettingsNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdSettingsNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdSettingsNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserUserIdSettingsNotificationsMutationKey() {
  return ['user', '/user/{userId}/settings/notifications', 'POST'] as const
}

export function getPostUserUserIdSettingsNotificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['settings']['notifications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdSettingsNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).settings.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdSettingsNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['settings']['notifications']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.user>['settings']['notifications']['post']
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
  const mutationDefaults = getPostUserUserIdSettingsNotificationsMutationOptions<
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

export function getUserUserIdSettingsPermissionsQueryKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/settings/permissions', params] as const
}

export function getUserUserIdSettingsPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdSettingsPermissionsQueryKey>
  >({
    queryKey: getUserUserIdSettingsPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .settings.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdSettingsPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdSettingsPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdSettingsPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdSettingsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdSettingsPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserUserIdSettingsPermissionsMutationKey() {
  return ['user', '/user/{userId}/settings/permissions', 'POST'] as const
}

export function getPostUserUserIdSettingsPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['settings']['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdSettingsPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).settings.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdSettingsPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['settings']['permissions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdSettingsPermissionsMutationOptions<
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

export function getUserUserIdWatchDataQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}/watch_data', params] as const
}

export function getUserUserIdWatchDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['watch_data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdWatchDataQueryKey>
  >({
    queryKey: getUserUserIdWatchDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .watch_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdWatchDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watch_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdWatchDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdWatchDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watch_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdWatchDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchKeywordQueryKey(options: Parameters<typeof client.search.keyword.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/keyword', keyArgs] as const
}

export function getSearchKeywordQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.keyword.get>>['error'], null>,
>(options: Parameters<typeof client.search.keyword.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchKeywordQueryKey>
  >({
    queryKey: getSearchKeywordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.keyword.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.keyword.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchCompanyQueryKey(options: Parameters<typeof client.search.company.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/company', keyArgs] as const
}

export function getSearchCompanyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.company.get>>['error'], null>,
>(options: Parameters<typeof client.search.company.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCompanyQueryKey>
  >({
    queryKey: getSearchCompanyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.company.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchCompany<
  TData = Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.company.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchCompanyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.company.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchCompanyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchCompany<
  TData = Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.company.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchCompanyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.company.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchCompanyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverMoviesQueryKey(
  options?: Parameters<typeof client.discover.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies', keyArgs] as const
}

export function getDiscoverMoviesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.movies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverMoviesQueryKey>
  >({
    queryKey: getDiscoverMoviesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverMovies<
  TData = Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverMovies<
  TData = Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverMoviesGenreGenreIdQueryKey(
  params: Parameters<typeof client.discover.movies.genre>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/genre/{genreId}', params, keyArgs] as const
}

export function getDiscoverMoviesGenreGenreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.genre>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverMoviesGenreGenreIdQueryKey>
  >({
    queryKey: getDiscoverMoviesGenreGenreIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.movies
        .genre(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverMoviesGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.genre>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesGenreGenreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverMoviesGenreGenreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverMoviesGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.genre>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesGenreGenreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverMoviesGenreGenreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverMoviesLanguageLanguageQueryKey(
  params: Parameters<typeof client.discover.movies.language>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/language/{language}', params, keyArgs] as const
}

export function getDiscoverMoviesLanguageLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.language>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverMoviesLanguageLanguageQueryKey>
  >({
    queryKey: getDiscoverMoviesLanguageLanguageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.movies
        .language(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverMoviesLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.language>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesLanguageLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverMoviesLanguageLanguageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverMoviesLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.language>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesLanguageLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverMoviesLanguageLanguageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverMoviesStudioStudioIdQueryKey(
  params: Parameters<typeof client.discover.movies.studio>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/studio/{studioId}', params, keyArgs] as const
}

export function getDiscoverMoviesStudioStudioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.studio>[0],
  options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverMoviesStudioStudioIdQueryKey>
  >({
    queryKey: getDiscoverMoviesStudioStudioIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.movies
        .studio(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverMoviesStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.studio>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesStudioStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverMoviesStudioStudioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverMoviesStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.movies.studio>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesStudioStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverMoviesStudioStudioIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverMoviesUpcomingQueryKey(
  options?: Parameters<typeof client.discover.movies.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/upcoming', keyArgs] as const
}

export function getDiscoverMoviesUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.movies.upcoming.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverMoviesUpcomingQueryKey>
  >({
    queryKey: getDiscoverMoviesUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.movies.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverMoviesUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverMoviesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverMoviesUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverMoviesUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverMoviesUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverTvQueryKey(options?: Parameters<typeof client.discover.tv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv', keyArgs] as const
}

export function getDiscoverTvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.tv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTvQueryKey>
  >({
    queryKey: getDiscoverTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTv<
  TData = Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverTv<
  TData = Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverTvLanguageLanguageQueryKey(
  params: Parameters<typeof client.discover.tv.language>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/language/{language}', params, keyArgs] as const
}

export function getDiscoverTvLanguageLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.language>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTvLanguageLanguageQueryKey>
  >({
    queryKey: getDiscoverTvLanguageLanguageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.tv
        .language(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTvLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.language>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvLanguageLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverTvLanguageLanguageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverTvLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.language>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvLanguageLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverTvLanguageLanguageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverTvGenreGenreIdQueryKey(
  params: Parameters<typeof client.discover.tv.genre>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/genre/{genreId}', params, keyArgs] as const
}

export function getDiscoverTvGenreGenreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.genre>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTvGenreGenreIdQueryKey>
  >({
    queryKey: getDiscoverTvGenreGenreIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.tv
        .genre(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTvGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.genre>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvGenreGenreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverTvGenreGenreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverTvGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.genre>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvGenreGenreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverTvGenreGenreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverTvNetworkNetworkIdQueryKey(
  params: Parameters<typeof client.discover.tv.network>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/network/{networkId}', params, keyArgs] as const
}

export function getDiscoverTvNetworkNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.network>[0],
  options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTvNetworkNetworkIdQueryKey>
  >({
    queryKey: getDiscoverTvNetworkNetworkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.tv
        .network(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTvNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.network>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvNetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverTvNetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverTvNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.tv.network>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvNetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverTvNetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverTvUpcomingQueryKey(
  options?: Parameters<typeof client.discover.tv.upcoming.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/upcoming', keyArgs] as const
}

export function getDiscoverTvUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.tv.upcoming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTvUpcomingQueryKey>
  >({
    queryKey: getDiscoverTvUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.tv.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTvUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverTvUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverTvUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTvUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverTvUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverTrendingQueryKey(
  options?: Parameters<typeof client.discover.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/trending', keyArgs] as const
}

export function getDiscoverTrendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discover.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverTrendingQueryKey>
  >({
    queryKey: getDiscoverTrendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverKeywordKeywordIdMoviesQueryKey(
  params: Parameters<typeof client.discover.keyword>[0],
  options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/keyword/{keywordId}/movies', params, keyArgs] as const
}

export function getDiscoverKeywordKeywordIdMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.keyword>[0],
  options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverKeywordKeywordIdMoviesQueryKey>
  >({
    queryKey: getDiscoverKeywordKeywordIdMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover
        .keyword(params)
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverKeywordKeywordIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.keyword>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverKeywordKeywordIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoverKeywordKeywordIdMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoverKeywordKeywordIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discover.keyword>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverKeywordKeywordIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoverKeywordKeywordIdMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoverGenresliderMovieQueryKey(
  options?: Parameters<typeof client.discover.genreslider.movie.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/genreslider/movie', keyArgs] as const
}

export function getDiscoverGenresliderMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.discover.genreslider.movie.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverGenresliderMovieQueryKey>
  >({
    queryKey: getDiscoverGenresliderMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.genreslider.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverGenresliderMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverGenresliderMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverGenresliderMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverGenresliderMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverGenresliderMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverGenresliderMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverGenresliderTvQueryKey(
  options?: Parameters<typeof client.discover.genreslider.tv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/genreslider/tv', keyArgs] as const
}

export function getDiscoverGenresliderTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.genreslider.tv.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverGenresliderTvQueryKey>
  >({
    queryKey: getDiscoverGenresliderTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.genreslider.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverGenresliderTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverGenresliderTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverGenresliderTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverGenresliderTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverGenresliderTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverGenresliderTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoverWatchlistQueryKey(
  options?: Parameters<typeof client.discover.watchlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/watchlist', keyArgs] as const
}

export function getDiscoverWatchlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.watchlist.get>>['error'], null>,
>(options?: Parameters<typeof client.discover.watchlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discover.watchlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoverWatchlistQueryKey>
  >({
    queryKey: getDiscoverWatchlistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discover.watchlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoverWatchlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.watchlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.watchlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverWatchlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.watchlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoverWatchlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoverWatchlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.watchlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.discover.watchlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoverWatchlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.watchlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoverWatchlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRequestQueryKey(options?: Parameters<typeof client.request.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['request', '/request', keyArgs] as const
}

export function getRequestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.get>>['error'], null>,
>(options?: Parameters<typeof client.request.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestQueryKey>
  >({
    queryKey: getRequestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.request.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRequest<
  TData = Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequest<
  TData = Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRequestMutationKey() {
  return ['request', '/request', 'POST'] as const
}

export function getPostRequestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.request.post>[0]
      options?: Parameters<typeof client.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.request.post>[0]
          options?: Parameters<typeof client.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRequestCountQueryKey() {
  return ['request', '/request/count'] as const
}

export function getRequestCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.count.get>>['error'], null>,
>(options?: Parameters<typeof client.request.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestCountQueryKey>
  >({
    queryKey: getRequestCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.request.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRequestCount<
  TData = Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestCount<
  TData = Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRequestCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRequestRequestIdQueryKey(params: Parameters<typeof client.request>[0]) {
  return ['request', '/request/{requestId}', params] as const
}

export function getRequestRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: Parameters<ReturnType<typeof client.request>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestRequestIdQueryKey>
  >({
    queryKey: getRequestRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .request(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRequestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRequestRequestIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRequestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRequestRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRequestRequestIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRequestRequestIdMutationKey() {
  return ['request', '/request/{requestId}', 'PUT'] as const
}

export function getPutRequestRequestIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.request>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.request>['put']>[0]
      options?: Parameters<ReturnType<typeof client.request>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRequestRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.request>['put']>[0]
          options?: Parameters<ReturnType<typeof client.request>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRequestRequestIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRequestRequestIdMutationKey() {
  return ['request', '/request/{requestId}', 'DELETE'] as const
}

export function getDeleteRequestRequestIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.request>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.request>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.request>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRequestRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.request>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.request>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRequestRequestIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRequestRequestIdRetryMutationKey() {
  return ['request', '/request/{requestId}/retry', 'POST'] as const
}

export function getPostRequestRequestIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.request>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.request>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.request>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.request>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.request>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestRequestIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestRequestIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.request>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.request>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.request>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.request>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestRequestIdRetryMutationOptions<TError, TOnMutateResult>(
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

export function getPostRequestRequestIdStatusMutationKey() {
  return ['request', '/request/{requestId}/{status}', 'POST'] as const
}

export function getPostRequestRequestIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.request>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  params2: Parameters<ReturnType<typeof client.request>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.request>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.request>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.request>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestRequestIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.request(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRequestRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.request>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.request>[0],
  params2: Parameters<ReturnType<typeof client.request>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.request>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.request>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.request>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRequestRequestIdStatusMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getMovieMovieIdQueryKey(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}', params, keyArgs] as const
}

export function getMovieMovieIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMovieMovieIdQueryKey>
  >({
    queryKey: getMovieMovieIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movie(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMovieMovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMovieMovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMovieMovieIdRecommendationsQueryKey(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}/recommendations', params, keyArgs] as const
}

export function getMovieMovieIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMovieMovieIdRecommendationsQueryKey>
  >({
    queryKey: getMovieMovieIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movie(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMovieMovieIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMovieMovieIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMovieMovieIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMovieMovieIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMovieMovieIdSimilarQueryKey(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}/similar', params, keyArgs] as const
}

export function getMovieMovieIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMovieMovieIdSimilarQueryKey>
  >({
    queryKey: getMovieMovieIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movie(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMovieMovieIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMovieMovieIdSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMovieMovieIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMovieMovieIdSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMovieMovieIdRatingsQueryKey(params: Parameters<typeof client.movie>[0]) {
  return ['movie', '/movie/{movieId}/ratings', params] as const
}

export function getMovieMovieIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMovieMovieIdRatingsQueryKey>
  >({
    queryKey: getMovieMovieIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movie(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMovieMovieIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMovieMovieIdRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMovieMovieIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMovieMovieIdRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMovieMovieIdRatingscombinedQueryKey(params: Parameters<typeof client.movie>[0]) {
  return ['movie', '/movie/{movieId}/ratingscombined', params] as const
}

export function getMovieMovieIdRatingscombinedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: Parameters<ReturnType<typeof client.movie>['ratingscombined']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMovieMovieIdRatingscombinedQueryKey>
  >({
    queryKey: getMovieMovieIdRatingscombinedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movie(params)
        .ratingscombined.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMovieMovieIdRatingscombined<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRatingscombinedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratingscombined']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMovieMovieIdRatingscombinedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMovieMovieIdRatingscombined<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMovieMovieIdRatingscombinedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratingscombined']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMovieMovieIdRatingscombinedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTvTvIdQueryKey(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}', params, keyArgs] as const
}

export function getTvTvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTvTvIdQueryKey>
  >({
    queryKey: getTvTvIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTvTvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTvTvIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTvTvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTvTvIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTvTvIdSeasonSeasonIdQueryKey(
  params: Parameters<typeof client.tv>[0],
  params2: Parameters<ReturnType<typeof client.tv>['season']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/season/{seasonId}', params, params2, keyArgs] as const
}

export function getTvTvIdSeasonSeasonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  params2: Parameters<ReturnType<typeof client.tv>['season']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTvTvIdSeasonSeasonIdQueryKey>
  >({
    queryKey: getTvTvIdSeasonSeasonIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tv(params)
        .season(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTvTvIdSeasonSeasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  params2: Parameters<ReturnType<typeof client.tv>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdSeasonSeasonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTvTvIdSeasonSeasonIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTvTvIdSeasonSeasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  params2: Parameters<ReturnType<typeof client.tv>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdSeasonSeasonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTvTvIdSeasonSeasonIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTvTvIdRecommendationsQueryKey(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/recommendations', params, keyArgs] as const
}

export function getTvTvIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTvTvIdRecommendationsQueryKey>
  >({
    queryKey: getTvTvIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tv(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTvTvIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTvTvIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTvTvIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTvTvIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTvTvIdSimilarQueryKey(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/similar', params, keyArgs] as const
}

export function getTvTvIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTvTvIdSimilarQueryKey>
  >({
    queryKey: getTvTvIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tv(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTvTvIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTvTvIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTvTvIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTvTvIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTvTvIdRatingsQueryKey(params: Parameters<typeof client.tv>[0]) {
  return ['tv', '/tv/{tvId}/ratings', params] as const
}

export function getTvTvIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTvTvIdRatingsQueryKey>
  >({
    queryKey: getTvTvIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tv(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTvTvIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTvTvIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTvTvIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tv>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTvTvIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTvTvIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPersonPersonIdQueryKey(
  params: Parameters<typeof client.person>[0],
  options?: Parameters<ReturnType<typeof client.person>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['person', '/person/{personId}', params, keyArgs] as const
}

export function getPersonPersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.person>[0],
  options?: Parameters<ReturnType<typeof client.person>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPersonPersonIdQueryKey>
  >({
    queryKey: getPersonPersonIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .person(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.person>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPersonPersonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.person>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPersonPersonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPersonPersonIdCombinedCreditsQueryKey(
  params: Parameters<typeof client.person>[0],
  options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['person', '/person/{personId}/combined_credits', params, keyArgs] as const
}

export function getPersonPersonIdCombinedCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.person>[0],
  options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPersonPersonIdCombinedCreditsQueryKey>
  >({
    queryKey: getPersonPersonIdCombinedCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .person(params)
        .combined_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePersonPersonIdCombinedCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.person>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonPersonIdCombinedCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPersonPersonIdCombinedCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePersonPersonIdCombinedCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.person>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonPersonIdCombinedCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPersonPersonIdCombinedCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMediaQueryKey(options?: Parameters<typeof client.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media', '/media', keyArgs] as const
}

export function getMediaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: Parameters<typeof client.media.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaQueryKey>
  >({
    queryKey: getMediaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMediaMediaIdMutationKey() {
  return ['media', '/media/{mediaId}', 'DELETE'] as const
}

export function getDeleteMediaMediaIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMediaMediaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMediaMediaIdStatusMutationKey() {
  return ['media', '/media/{mediaId}/{status}', 'POST'] as const
}

export function getPostMediaMediaIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.media>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media>[0],
  params2: Parameters<ReturnType<typeof client.media>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.media>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.media>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.media>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaMediaIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaMediaIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.media>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media>[0],
  params2: Parameters<ReturnType<typeof client.media>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.media>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.media>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.media>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaMediaIdStatusMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getMediaMediaIdWatchDataQueryKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{mediaId}/watch_data', params] as const
}

export function getMediaMediaIdWatchDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: Parameters<ReturnType<typeof client.media>['watch_data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaMediaIdWatchDataQueryKey>
  >({
    queryKey: getMediaMediaIdWatchDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media(params)
        .watch_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaMediaIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdWatchDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['watch_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaMediaIdWatchDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaMediaIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdWatchDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['watch_data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaMediaIdWatchDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCollectionCollectionIdQueryKey(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collection', '/collection/{collectionId}', params, keyArgs] as const
}

export function getCollectionCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionCollectionIdQueryKey>
  >({
    queryKey: getCollectionCollectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServiceRadarrQueryKey() {
  return ['service', '/service/radarr'] as const
}

export function getServiceRadarrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.radarr.get>>['error'], null>,
>(options?: Parameters<typeof client.service.radarr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceRadarrQueryKey>
  >({
    queryKey: getServiceRadarrQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service.radarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServiceRadarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceRadarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServiceRadarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceRadarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServiceRadarrRadarrIdQueryKey(
  params: Parameters<typeof client.service.radarr>[0],
) {
  return ['service', '/service/radarr/{radarrId}', params] as const
}

export function getServiceRadarrRadarrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.radarr>[0],
  options?: Parameters<ReturnType<typeof client.service.radarr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceRadarrRadarrIdQueryKey>
  >({
    queryKey: getServiceRadarrRadarrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service
        .radarr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServiceRadarrRadarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.radarr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceRadarrRadarrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.radarr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServiceRadarrRadarrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServiceRadarrRadarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.radarr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceRadarrRadarrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.radarr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServiceRadarrRadarrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServiceSonarrQueryKey() {
  return ['service', '/service/sonarr'] as const
}

export function getServiceSonarrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.sonarr.get>>['error'], null>,
>(options?: Parameters<typeof client.service.sonarr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceSonarrQueryKey>
  >({
    queryKey: getServiceSonarrQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service.sonarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceSonarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceSonarrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServiceSonarrSonarrIdQueryKey(
  params: Parameters<typeof client.service.sonarr>[0],
) {
  return ['service', '/service/sonarr/{sonarrId}', params] as const
}

export function getServiceSonarrSonarrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr>[0],
  options?: Parameters<ReturnType<typeof client.service.sonarr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceSonarrSonarrIdQueryKey>
  >({
    queryKey: getServiceSonarrSonarrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service
        .sonarr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServiceSonarrSonarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrSonarrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServiceSonarrSonarrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServiceSonarrSonarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrSonarrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServiceSonarrSonarrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServiceSonarrLookupTmdbIdQueryKey(
  params: Parameters<typeof client.service.sonarr.lookup>[0],
) {
  return ['service', '/service/sonarr/lookup/{tmdbId}', params] as const
}

export function getServiceSonarrLookupTmdbIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr.lookup>[0],
  options?: Parameters<ReturnType<typeof client.service.sonarr.lookup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceSonarrLookupTmdbIdQueryKey>
  >({
    queryKey: getServiceSonarrLookupTmdbIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service.sonarr
        .lookup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServiceSonarrLookupTmdbId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr.lookup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrLookupTmdbIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr.lookup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServiceSonarrLookupTmdbIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServiceSonarrLookupTmdbId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service.sonarr.lookup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceSonarrLookupTmdbIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr.lookup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServiceSonarrLookupTmdbIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsQueryKey>
  >({
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudioStudioIdQueryKey(params: Parameters<typeof client.studio>[0]) {
  return ['studio', '/studio/{studioId}', params] as const
}

export function getStudioStudioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.studio>[0],
  options?: Parameters<ReturnType<typeof client.studio>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudioStudioIdQueryKey>
  >({
    queryKey: getStudioStudioIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .studio(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.studio>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudioStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudioStudioIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.studio>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudioStudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudioStudioIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkNetworkIdQueryKey(params: Parameters<typeof client.network>[0]) {
  return ['network', '/network/{networkId}', params] as const
}

export function getNetworkNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.network>[0],
  options?: Parameters<ReturnType<typeof client.network>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkNetworkIdQueryKey>
  >({
    queryKey: getNetworkNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .network(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.network>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.network>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.network>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.network>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenresMovieQueryKey(options?: Parameters<typeof client.genres.movie.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/movie', keyArgs] as const
}

export function getGenresMovieQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.movie.get>>['error'], null>,
>(options?: Parameters<typeof client.genres.movie.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresMovieQueryKey>
  >({
    queryKey: getGenresMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGenresMovie<
  TData = Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenresMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenresMovie<
  TData = Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenresMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenresTvQueryKey(options?: Parameters<typeof client.genres.tv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/tv', keyArgs] as const
}

export function getGenresTvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.tv.get>>['error'], null>,
>(options?: Parameters<typeof client.genres.tv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresTvQueryKey>
  >({
    queryKey: getGenresTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGenresTv<
  TData = Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenresTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenresTv<
  TData = Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenresTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackdropsQueryKey() {
  return ['backdrops', '/backdrops'] as const
}

export function getBackdropsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backdrops.get>>['error'], null>,
>(options?: Parameters<typeof client.backdrops.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackdropsQueryKey>
  >({
    queryKey: getBackdropsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backdrops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackdrops<
  TData = Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backdrops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackdropsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backdrops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackdropsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackdrops<
  TData = Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backdrops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackdropsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backdrops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackdropsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIssueQueryKey(options?: Parameters<typeof client.issue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue', '/issue', keyArgs] as const
}

export function getIssueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.get>>['error'], null>,
>(options?: Parameters<typeof client.issue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssueQueryKey>
  >({
    queryKey: getIssueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.issue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssue<
  TData = Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssue<
  TData = Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIssueMutationKey() {
  return ['issue', '/issue', 'POST'] as const
}

export function getPostIssueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.issue.post>[0]
      options?: Parameters<typeof client.issue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.issue.post>[0]
          options?: Parameters<typeof client.issue.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIssueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIssueCountQueryKey() {
  return ['issue', '/issue/count'] as const
}

export function getIssueCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.count.get>>['error'], null>,
>(options?: Parameters<typeof client.issue.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssueCountQueryKey>
  >({
    queryKey: getIssueCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.issue.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIssueCount<
  TData = Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssueCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssueCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssueCount<
  TData = Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIssueCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssueCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIssueIssueIdQueryKey(params: Parameters<typeof client.issue>[0]) {
  return ['issue', '/issue/{issueId}', params] as const
}

export function getIssueIssueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issue>[0],
  options?: Parameters<ReturnType<typeof client.issue>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIssueIssueIdQueryKey>
  >({
    queryKey: getIssueIssueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .issue(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIssueIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issue>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueIssueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIssueIssueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIssueIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.issue>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueIssueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIssueIssueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIssueIssueIdMutationKey() {
  return ['issue', '/issue/{issueId}', 'DELETE'] as const
}

export function getDeleteIssueIssueIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.issue>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.issue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssueIssueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issue(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssueIssueId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.issue>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.issue>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssueIssueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIssueIssueIdCommentMutationKey() {
  return ['issue', '/issue/{issueId}/comment', 'POST'] as const
}

export function getPostIssueIssueIdCommentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issue>['comment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issue>['comment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.issue>['comment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.issue>['comment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueIssueIdCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issue(params).comment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssueIssueIdComment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issue>['comment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issue>['comment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.issue>['comment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.issue>['comment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIssueIssueIdCommentMutationOptions<TError, TOnMutateResult>(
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

export function getIssueCommentCommentIdQueryKey(
  params: Parameters<typeof client.issueComment>[0],
) {
  return ['issueComment', '/issueComment/{commentId}', params] as const
}

export function getIssueCommentCommentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.issueComment>[0],
  options?: Parameters<ReturnType<typeof client.issueComment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIssueCommentCommentIdQueryKey>
  >({
    queryKey: getIssueCommentCommentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .issueComment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIssueCommentCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.issueComment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueCommentCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issueComment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIssueCommentCommentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIssueCommentCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.issueComment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIssueCommentCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issueComment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIssueCommentCommentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIssueCommentCommentIdMutationKey() {
  return ['issueComment', '/issueComment/{commentId}', 'PUT'] as const
}

export function getPutIssueCommentCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issueComment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issueComment>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.issueComment>['put']>[0]
      options?: Parameters<ReturnType<typeof client.issueComment>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIssueCommentCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issueComment(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIssueCommentCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issueComment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issueComment>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.issueComment>['put']>[0]
          options?: Parameters<ReturnType<typeof client.issueComment>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIssueCommentCommentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIssueCommentCommentIdMutationKey() {
  return ['issueComment', '/issueComment/{commentId}', 'DELETE'] as const
}

export function getDeleteIssueCommentCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.issueComment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.issueComment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.issueComment>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.issueComment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIssueCommentCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issueComment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssueCommentCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issueComment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.issueComment>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.issueComment>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.issueComment>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIssueCommentCommentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostIssueIssueIdStatusMutationKey() {
  return ['issue', '/issue/{issueId}/{status}', 'POST'] as const
}

export function getPostIssueIssueIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issue>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issue>[0],
  params2: Parameters<ReturnType<typeof client.issue>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.issue>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.issue>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.issue>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIssueIssueIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.issue(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIssueIssueIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issue>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.issue>[0],
  params2: Parameters<ReturnType<typeof client.issue>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.issue>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.issue>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.issue>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIssueIssueIdStatusMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getKeywordKeywordIdQueryKey(params: Parameters<typeof client.keyword>[0]) {
  return ['keyword', '/keyword/{keywordId}', params] as const
}

export function getKeywordKeywordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keyword>[0],
  options?: Parameters<ReturnType<typeof client.keyword>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeywordKeywordIdQueryKey>
  >({
    queryKey: getKeywordKeywordIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keyword(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keyword>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keyword>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeywordKeywordIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keyword>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keyword>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeywordKeywordIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWatchprovidersRegionsQueryKey() {
  return ['watchproviders', '/watchproviders/regions'] as const
}

export function getWatchprovidersRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.watchproviders.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watchproviders.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchprovidersRegionsQueryKey>
  >({
    queryKey: getWatchprovidersRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watchproviders.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWatchprovidersRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watchproviders.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWatchprovidersRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWatchprovidersRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watchproviders.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWatchprovidersRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWatchprovidersMoviesQueryKey(
  options: Parameters<typeof client.watchproviders.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watchproviders', '/watchproviders/movies', keyArgs] as const
}

export function getWatchprovidersMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.movies.get>>['error'], null>,
>(options: Parameters<typeof client.watchproviders.movies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watchproviders.movies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchprovidersMoviesQueryKey>
  >({
    queryKey: getWatchprovidersMoviesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watchproviders.movies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWatchprovidersMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.movies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWatchprovidersMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWatchprovidersMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.movies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWatchprovidersMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWatchprovidersTvQueryKey(
  options: Parameters<typeof client.watchproviders.tv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watchproviders', '/watchproviders/tv', keyArgs] as const
}

export function getWatchprovidersTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.tv.get>>['error'], null>,
>(options: Parameters<typeof client.watchproviders.tv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.watchproviders.tv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWatchprovidersTvQueryKey>
  >({
    queryKey: getWatchprovidersTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.watchproviders.tv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWatchprovidersTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.tv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.watchproviders.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWatchprovidersTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWatchprovidersTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.tv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.watchproviders.tv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWatchprovidersTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWatchprovidersTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
