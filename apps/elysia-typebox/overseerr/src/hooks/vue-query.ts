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

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getStatusAppdataQueryKey() {
  return ['status', '/status/appdata'] as const
}

export function getStatusAppdataQueryOptions(
  options?: Parameters<typeof client.status.appdata.get>[0],
) {
  return {
    queryKey: getStatusAppdataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.appdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusAppdata<
  TData = Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.appdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusAppdataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.appdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusAppdataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.appdata.get({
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

export function getSettingsMainQueryKey() {
  return ['settings', '/settings/main'] as const
}

export function getSettingsMainQueryOptions(
  options?: Parameters<typeof client.settings.main.get>[0],
) {
  return {
    queryKey: getSettingsMainQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.main.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsMain<
  TData = Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsMainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.main.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsMainQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.main.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.main.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.main.post>[0]
            options?: Parameters<typeof client.settings.main.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsPlexQueryOptions(
  options?: Parameters<typeof client.settings.plex.get>[0],
) {
  return {
    queryKey: getSettingsPlexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.plex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsPlex<
  TData = Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsPlexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPlexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.plex.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.plex.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.plex.post>[0]
            options?: Parameters<typeof client.settings.plex.post>[1]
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

export function getSettingsPlexLibraryQueryOptions(
  options?: Parameters<typeof client.settings.plex.library.get>[0],
) {
  return {
    queryKey: getSettingsPlexLibraryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.plex.library.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.library.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.library.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsPlexLibraryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.library.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPlexLibraryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.plex.library.get({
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

export function getSettingsPlexSyncQueryKey() {
  return ['settings', '/settings/plex/sync'] as const
}

export function getSettingsPlexSyncQueryOptions(
  options?: Parameters<typeof client.settings.plex.sync.get>[0],
) {
  return {
    queryKey: getSettingsPlexSyncQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.plex.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsPlexSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPlexSyncQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.plex.sync.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsPlexDevicesServersQueryOptions(
  options?: Parameters<typeof client.settings.plex.devices.servers.get>[0],
) {
  return {
    queryKey: getSettingsPlexDevicesServersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.plex.devices.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsPlexDevicesServersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.devices.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPlexDevicesServersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.plex.devices.servers.get({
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

export function getSettingsPlexUsersQueryKey() {
  return ['settings', '/settings/plex/users'] as const
}

export function getSettingsPlexUsersQueryOptions(
  options?: Parameters<typeof client.settings.plex.users.get>[0],
) {
  return {
    queryKey: getSettingsPlexUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.plex.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsPlexUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPlexUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.plex.users.get({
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

export function getSettingsTautulliQueryKey() {
  return ['settings', '/settings/tautulli'] as const
}

export function getSettingsTautulliQueryOptions(
  options?: Parameters<typeof client.settings.tautulli.get>[0],
) {
  return {
    queryKey: getSettingsTautulliQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.tautulli.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.tautulli.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.tautulli.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsTautulliQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.tautulli.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsTautulliQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.tautulli.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.tautulli.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.settings.tautulli.post>[0]
            options?: Parameters<typeof client.settings.tautulli.post>[1]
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

export function getSettingsRadarrQueryOptions(
  options?: Parameters<typeof client.settings.radarr.get>[0],
) {
  return {
    queryKey: getSettingsRadarrQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.radarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsRadarrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsRadarrQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.radarr.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.radarr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.radarr.post>[0]
            options?: Parameters<typeof client.settings.radarr.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>) {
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
      const { data, error } = await client.settings.radarr(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>) {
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
      const { data, error } = await client.settings.radarr(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>,
) {
  return ['settings', '/settings/radarr/{radarrId}/profiles', toValue(params)] as const
}

export function getSettingsRadarrRadarrIdProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>,
  options?: Parameters<ReturnType<typeof client.settings.radarr>['profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsRadarrRadarrIdProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .radarr(toValue(params))
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.radarr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsRadarrRadarrIdProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSettingsRadarrRadarrIdProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .radarr(toValue(params))
          .profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsSonarrQueryKey() {
  return ['settings', '/settings/sonarr'] as const
}

export function getSettingsSonarrQueryOptions(
  options?: Parameters<typeof client.settings.sonarr.get>[0],
) {
  return {
    queryKey: getSettingsSonarrQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.sonarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsSonarrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsSonarrQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.sonarr.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.sonarr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.sonarr.post>[0]
            options?: Parameters<typeof client.settings.sonarr.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.sonarr>[0]>) {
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
      const { data, error } = await client.settings.sonarr(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.sonarr>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.sonarr>[0]>) {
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
      const { data, error } = await client.settings.sonarr(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.sonarr>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsPublicQueryOptions(
  options?: Parameters<typeof client.settings.public.get>[0],
) {
  return {
    queryKey: getSettingsPublicQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPublicQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.public.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsJobsQueryOptions(
  options?: Parameters<typeof client.settings.jobs.get>[0],
) {
  return {
    queryKey: getSettingsJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.jobs.get({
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

export function getPostSettingsJobsJobIdRunMutationKey() {
  return ['settings', '/settings/jobs/{jobId}/run', 'POST'] as const
}

export function getPostSettingsJobsJobIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>) {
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
      const { data, error } = await client.settings.jobs(toValue(params)).run.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>) {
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
      const { data, error } = await client.settings.jobs(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>) {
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
      const { data, error } = await client.settings
        .jobs(toValue(params))
        .schedule.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsCacheQueryOptions(
  options?: Parameters<typeof client.settings.cache.get>[0],
) {
  return {
    queryKey: getSettingsCacheQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsCache<
  TData = Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsCacheQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsCacheQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.cache.get({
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

export function getPostSettingsCacheCacheIdFlushMutationKey() {
  return ['settings', '/settings/cache/{cacheId}/flush', 'POST'] as const
}

export function getPostSettingsCacheCacheIdFlushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.cache>[0]>) {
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
      const { data, error } = await client.settings.cache(toValue(params)).flush.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.cache>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsLogsQueryOptions(
  options?: Parameters<typeof client.settings.logs.get>[0],
) {
  return {
    queryKey: getSettingsLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.logs.get({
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

export function getSettingsNotificationsEmailQueryKey() {
  return ['settings', '/settings/notifications/email'] as const
}

export function getSettingsNotificationsEmailQueryOptions(
  options?: Parameters<typeof client.settings.notifications.email.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsEmailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsNotificationsEmailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.email.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsDiscordQueryOptions(
  options?: Parameters<typeof client.settings.notifications.discord.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsDiscordQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.discord.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsDiscordQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsDiscordQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.discord.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsLunaseaQueryOptions(
  options?: Parameters<typeof client.settings.notifications.lunasea.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsLunaseaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.lunasea.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsLunaseaQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsLunaseaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.lunasea.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsPushbulletQueryOptions(
  options?: Parameters<typeof client.settings.notifications.pushbullet.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsPushbulletQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.pushbullet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsPushbulletQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsPushbulletQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.pushbullet.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsPushoverQueryOptions(
  options?: Parameters<typeof client.settings.notifications.pushover.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsPushoverQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.pushover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsPushoverQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsPushoverQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.pushover.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsPushoverSoundsQueryOptions(
  options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsPushoverSoundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.pushover.sounds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsPushoverSoundsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsPushoverSoundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.pushover.sounds.get({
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

export function getSettingsNotificationsGotifyQueryKey() {
  return ['settings', '/settings/notifications/gotify'] as const
}

export function getSettingsNotificationsGotifyQueryOptions(
  options?: Parameters<typeof client.settings.notifications.gotify.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsGotifyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.gotify.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsGotifyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsGotifyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.gotify.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsSlackQueryOptions(
  options?: Parameters<typeof client.settings.notifications.slack.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsSlackQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.slack.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsSlackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsNotificationsSlackQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.slack.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsTelegramQueryOptions(
  options?: Parameters<typeof client.settings.notifications.telegram.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsTelegramQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.telegram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsTelegramQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsTelegramQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.telegram.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsWebpushQueryOptions(
  options?: Parameters<typeof client.settings.notifications.webpush.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsWebpushQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.webpush.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsWebpushQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsWebpushQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.webpush.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsNotificationsWebhookQueryOptions(
  options?: Parameters<typeof client.settings.notifications.webhook.get>[0],
) {
  return {
    queryKey: getSettingsNotificationsWebhookQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.notifications.webhook.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsNotificationsWebhookQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSettingsNotificationsWebhookQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.notifications.webhook.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsDiscoverQueryOptions(
  options?: Parameters<typeof client.settings.discover.get>[0],
) {
  return {
    queryKey: getSettingsDiscoverQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.discover.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsDiscoverQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsDiscoverQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.discover.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.settings.discover.post>[0]
            options?: Parameters<typeof client.settings.discover.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.discover>[0]>) {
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
      const { data, error } = await client.settings.discover(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.discover>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.discover>[0]>) {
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
      const { data, error } = await client.settings.discover(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.discover>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSettingsDiscoverResetQueryOptions(
  options?: Parameters<typeof client.settings.discover.reset.get>[0],
) {
  return {
    queryKey: getSettingsDiscoverResetQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.discover.reset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsDiscoverResetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.reset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsDiscoverResetQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.discover.reset.get({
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

export function getSettingsAboutQueryKey() {
  return ['settings', '/settings/about'] as const
}

export function getSettingsAboutQueryOptions(
  options?: Parameters<typeof client.settings.about.get>[0],
) {
  return {
    queryKey: getSettingsAboutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsAbout<
  TData = Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsAboutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.about.get({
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

export function getAuthMeQueryKey() {
  return ['auth', '/auth/me'] as const
}

export function getAuthMeQueryOptions(options?: Parameters<typeof client.auth.me.get>[0]) {
  return {
    queryKey: getAuthMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.me.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.plex.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.plex.post>[0]
            options?: Parameters<typeof client.auth.plex.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.local.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.local.post>[0]
            options?: Parameters<typeof client.auth.local.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.logout.post>[0]
            options?: Parameters<typeof client.auth.logout.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.auth)['reset-password']>[0]>) {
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
      const { data, error } = await client.auth['reset-password'](toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['reset-password']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserQueryOptions(options?: Parameters<typeof client.user.get>[0]) {
  return {
    queryKey: getUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserUserIdPushSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/pushSubscriptions', toValue(params)] as const
}

export function getUserUserIdPushSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['pushSubscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdPushSubscriptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .pushSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdPushSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdPushSubscriptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .pushSubscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdPushSubscriptionEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['pushSubscription']>[0]>,
) {
  return [
    'user',
    '/user/{userId}/pushSubscription/{endpoint}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserUserIdPushSubscriptionEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['pushSubscription']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdPushSubscriptionEndpointQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .pushSubscription(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['pushSubscription']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdPushSubscriptionEndpointQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdPushSubscriptionEndpointQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .pushSubscription(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['pushSubscription']>[0]>,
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
        .user(toValue(params))
        .pushSubscription(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['pushSubscription']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserUserIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
  return ['user', '/user/{userId}', toValue(params)] as const
}

export function getUserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserUserIdMutationKey() {
  return ['user', '/user/{userId}', 'PUT'] as const
}

export function getPutUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client.user(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client.user(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/requests', toValue(params), keyArgs] as const
}

export function getUserUserIdRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdRequestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdQuotaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/quota', toValue(params)] as const
}

export function getUserUserIdQuotaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdQuotaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .quota.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdQuotaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdQuotaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .quota.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdWatchlistQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/watchlist', toValue(params), keyArgs] as const
}

export function getUserUserIdWatchlistQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdWatchlistQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .watchlist.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdWatchlistQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdWatchlistQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .watchlist.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdSettingsMainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/settings/main', toValue(params)] as const
}

export function getUserUserIdSettingsMainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['settings']['main']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdSettingsMainQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .settings.main.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdSettingsMainQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdSettingsMainQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .settings.main.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client.user(toValue(params)).settings.main.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserUserIdSettingsPasswordQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/settings/password', toValue(params)] as const
}

export function getUserUserIdSettingsPasswordQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['settings']['password']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdSettingsPasswordQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .settings.password.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdSettingsPasswordQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdSettingsPasswordQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .settings.password.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client
        .user(toValue(params))
        .settings.password.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/settings/notifications', toValue(params)] as const
}

export function getUserUserIdSettingsNotificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdSettingsNotificationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .settings.notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdSettingsNotificationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdSettingsNotificationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .settings.notifications.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client
        .user(toValue(params))
        .settings.notifications.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/settings/permissions', toValue(params)] as const
}

export function getUserUserIdSettingsPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdSettingsPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .settings.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdSettingsPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdSettingsPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .settings.permissions.get({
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

export function getPostUserUserIdSettingsPermissionsMutationKey() {
  return ['user', '/user/{userId}/settings/permissions', 'POST'] as const
}

export function getPostUserUserIdSettingsPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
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
      const { data, error } = await client
        .user(toValue(params))
        .settings.permissions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user>['settings']['permissions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.user>['settings']['permissions']['post']
            >[1]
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

export function getUserUserIdWatchDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/watch_data', toValue(params)] as const
}

export function getUserUserIdWatchDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['watch_data']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdWatchDataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .watch_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdWatchDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdWatchDataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .watch_data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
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

export function getSearchKeywordQueryKey(options: Parameters<typeof client.search.keyword.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/keyword', keyArgs] as const
}

export function getSearchKeywordQueryOptions(
  options: Parameters<typeof client.search.keyword.get>[0],
) {
  return {
    queryKey: getSearchKeywordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.keyword.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchKeywordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchKeywordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.keyword.get({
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

export function getSearchCompanyQueryKey(options: Parameters<typeof client.search.company.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/company', keyArgs] as const
}

export function getSearchCompanyQueryOptions(
  options: Parameters<typeof client.search.company.get>[0],
) {
  return {
    queryKey: getSearchCompanyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.company.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCompany<
  TData = Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.company.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchCompanyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.company.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCompanyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.company.get({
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

export function getDiscoverMoviesQueryKey(
  options?: Parameters<typeof client.discover.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies', keyArgs] as const
}

export function getDiscoverMoviesQueryOptions(
  options?: Parameters<typeof client.discover.movies.get>[0],
) {
  return {
    queryKey: getDiscoverMoviesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoverMovies<
  TData = Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
          ReturnType<typeof getDiscoverMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverMoviesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.movies.get({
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

export function getDiscoverMoviesGenreGenreIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.genre>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/genre/{genreId}', toValue(params), keyArgs] as const
}

export function getDiscoverMoviesGenreGenreIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.genre>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverMoviesGenreGenreIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.movies
        .genre(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.genre>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverMoviesGenreGenreIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverMoviesGenreGenreIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.movies
          .genre(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoverMoviesLanguageLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.language>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/language/{language}', toValue(params), keyArgs] as const
}

export function getDiscoverMoviesLanguageLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.language>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverMoviesLanguageLanguageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.movies
        .language(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.language>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverMoviesLanguageLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverMoviesLanguageLanguageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.movies
          .language(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoverMoviesStudioStudioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.studio>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/movies/studio/{studioId}', toValue(params), keyArgs] as const
}

export function getDiscoverMoviesStudioStudioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.studio>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverMoviesStudioStudioIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.movies
        .studio(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.movies.studio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverMoviesStudioStudioIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverMoviesStudioStudioIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.movies
          .studio(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDiscoverMoviesUpcomingQueryOptions(
  options?: Parameters<typeof client.discover.movies.upcoming.get>[0],
) {
  return {
    queryKey: getDiscoverMoviesUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.movies.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverMoviesUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverMoviesUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.movies.upcoming.get({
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

export function getDiscoverTvQueryKey(options?: Parameters<typeof client.discover.tv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv', keyArgs] as const
}

export function getDiscoverTvQueryOptions(options?: Parameters<typeof client.discover.tv.get>[0]) {
  return {
    queryKey: getDiscoverTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscoverTv<
  TData = Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
          ReturnType<typeof getDiscoverTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.tv.get({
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

export function getDiscoverTvLanguageLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.language>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/language/{language}', toValue(params), keyArgs] as const
}

export function getDiscoverTvLanguageLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.language>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverTvLanguageLanguageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.tv
        .language(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.language>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverTvLanguageLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverTvLanguageLanguageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.tv
          .language(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoverTvGenreGenreIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.genre>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/genre/{genreId}', toValue(params), keyArgs] as const
}

export function getDiscoverTvGenreGenreIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.genre>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverTvGenreGenreIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.tv
        .genre(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.genre>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverTvGenreGenreIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverTvGenreGenreIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.tv
          .genre(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDiscoverTvNetworkNetworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.network>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/tv/network/{networkId}', toValue(params), keyArgs] as const
}

export function getDiscoverTvNetworkNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.network>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverTvNetworkNetworkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.tv
        .network(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.tv.network>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverTvNetworkNetworkIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverTvNetworkNetworkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.tv
          .network(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDiscoverTvUpcomingQueryOptions(
  options?: Parameters<typeof client.discover.tv.upcoming.get>[0],
) {
  return {
    queryKey: getDiscoverTvUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.tv.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverTvUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverTvUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.tv.upcoming.get({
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

export function getDiscoverTrendingQueryKey(
  options?: Parameters<typeof client.discover.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/trending', keyArgs] as const
}

export function getDiscoverTrendingQueryOptions(
  options?: Parameters<typeof client.discover.trending.get>[0],
) {
  return {
    queryKey: getDiscoverTrendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.trending.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverTrendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.trending.get({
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

export function getDiscoverKeywordKeywordIdMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.keyword>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/keyword/{keywordId}/movies', toValue(params), keyArgs] as const
}

export function getDiscoverKeywordKeywordIdMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.discover.keyword>[0]>,
  options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => getDiscoverKeywordKeywordIdMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover
        .keyword(toValue(params))
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.discover.keyword>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverKeywordKeywordIdMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDiscoverKeywordKeywordIdMoviesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover
          .keyword(toValue(params))
          .movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDiscoverGenresliderMovieQueryOptions(
  options?: Parameters<typeof client.discover.genreslider.movie.get>[0],
) {
  return {
    queryKey: getDiscoverGenresliderMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.genreslider.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverGenresliderMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverGenresliderMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.genreslider.movie.get({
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

export function getDiscoverGenresliderTvQueryKey(
  options?: Parameters<typeof client.discover.genreslider.tv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/genreslider/tv', keyArgs] as const
}

export function getDiscoverGenresliderTvQueryOptions(
  options?: Parameters<typeof client.discover.genreslider.tv.get>[0],
) {
  return {
    queryKey: getDiscoverGenresliderTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.genreslider.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverGenresliderTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverGenresliderTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.genreslider.tv.get({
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

export function getDiscoverWatchlistQueryKey(
  options?: Parameters<typeof client.discover.watchlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discover', '/discover/watchlist', keyArgs] as const
}

export function getDiscoverWatchlistQueryOptions(
  options?: Parameters<typeof client.discover.watchlist.get>[0],
) {
  return {
    queryKey: getDiscoverWatchlistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discover.watchlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.watchlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.discover.watchlist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDiscoverWatchlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.watchlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscoverWatchlistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discover.watchlist.get({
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

export function getRequestQueryKey(options?: Parameters<typeof client.request.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['request', '/request', keyArgs] as const
}

export function getRequestQueryOptions(options?: Parameters<typeof client.request.get>[0]) {
  return {
    queryKey: getRequestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.request.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRequest<
  TData = Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
          ReturnType<typeof getRequestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRequestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.request.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.request.post>[0]
            options?: Parameters<typeof client.request.post>[1]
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

export function getRequestCountQueryOptions(
  options?: Parameters<typeof client.request.count.get>[0],
) {
  return {
    queryKey: getRequestCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.request.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRequestCount<
  TData = Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
          ReturnType<typeof getRequestCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRequestCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.request.count.get({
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

export function getRequestRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
) {
  return ['request', '/request/{requestId}', toValue(params)] as const
}

export function getRequestRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: Parameters<ReturnType<typeof client.request>['get']>[0],
) {
  return {
    queryKey: computed(() => getRequestRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .request(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequestRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequestRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .request(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRequestRequestIdMutationKey() {
  return ['request', '/request/{requestId}', 'PUT'] as const
}

export function getPutRequestRequestIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>) {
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
      const { data, error } = await client.request(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>) {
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
      const { data, error } = await client.request(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>) {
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
      const { data, error } = await client.request(toValue(params)).retry.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.request>>[0]>,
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
      const { data, error } = await client
        .request(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.request>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.request>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}', toValue(params), keyArgs] as const
}

export function getMovieMovieIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['get']>[0],
) {
  return {
    queryKey: computed(() => getMovieMovieIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movie(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMovieMovieIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMovieMovieIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movie(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMovieMovieIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}/recommendations', toValue(params), keyArgs] as const
}

export function getMovieMovieIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMovieMovieIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movie(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMovieMovieIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMovieMovieIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movie(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMovieMovieIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['movie', '/movie/{movieId}/similar', toValue(params), keyArgs] as const
}

export function getMovieMovieIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getMovieMovieIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movie(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMovieMovieIdSimilarQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMovieMovieIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movie(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMovieMovieIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
) {
  return ['movie', '/movie/{movieId}/ratings', toValue(params)] as const
}

export function getMovieMovieIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMovieMovieIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movie(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMovieMovieIdRatingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMovieMovieIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movie(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMovieMovieIdRatingscombinedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
) {
  return ['movie', '/movie/{movieId}/ratingscombined', toValue(params)] as const
}

export function getMovieMovieIdRatingscombinedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: Parameters<ReturnType<typeof client.movie>['ratingscombined']['get']>[0],
) {
  return {
    queryKey: computed(() => getMovieMovieIdRatingscombinedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movie(toValue(params))
        .ratingscombined.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movie>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMovieMovieIdRatingscombinedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMovieMovieIdRatingscombinedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movie(toValue(params))
          .ratingscombined.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTvTvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}', toValue(params), keyArgs] as const
}

export function getTvTvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['get']>[0],
) {
  return {
    queryKey: computed(() => getTvTvIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTvTvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTvTvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTvTvIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTvTvIdSeasonSeasonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tv>['season']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/season/{seasonId}', toValue(params), toValue(params2), keyArgs] as const
}

export function getTvTvIdSeasonSeasonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tv>['season']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTvTvIdSeasonSeasonIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tv(toValue(params))
        .season(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tv>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTvTvIdSeasonSeasonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTvTvIdSeasonSeasonIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tv(toValue(params))
          .season(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTvTvIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/recommendations', toValue(params), keyArgs] as const
}

export function getTvTvIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getTvTvIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tv(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTvTvIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTvTvIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tv(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTvTvIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tv', '/tv/{tvId}/similar', toValue(params), keyArgs] as const
}

export function getTvTvIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getTvTvIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tv(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTvTvIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTvTvIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tv(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTvTvIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
) {
  return ['tv', '/tv/{tvId}/ratings', toValue(params)] as const
}

export function getTvTvIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTvTvIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tv(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTvTvIdRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTvTvIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tv(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPersonPersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: Parameters<ReturnType<typeof client.person>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['person', '/person/{personId}', toValue(params), keyArgs] as const
}

export function getPersonPersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: Parameters<ReturnType<typeof client.person>['get']>[0],
) {
  return {
    queryKey: computed(() => getPersonPersonIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .person(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonPersonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPersonPersonIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .person(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPersonPersonIdCombinedCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['person', '/person/{personId}/combined_credits', toValue(params), keyArgs] as const
}

export function getPersonPersonIdCombinedCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0],
) {
  return {
    queryKey: computed(() => getPersonPersonIdCombinedCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .person(toValue(params))
        .combined_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.person>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPersonPersonIdCombinedCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPersonPersonIdCombinedCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .person(toValue(params))
          .combined_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMediaQueryKey(options?: Parameters<typeof client.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media', '/media', keyArgs] as const
}

export function getMediaQueryOptions(options?: Parameters<typeof client.media.get>[0]) {
  return {
    queryKey: getMediaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          ReturnType<typeof getMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMediaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.get({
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

export function getDeleteMediaMediaIdMutationKey() {
  return ['media', '/media/{mediaId}', 'DELETE'] as const
}

export function getDeleteMediaMediaIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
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
      const { data, error } = await client.media(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.media>>[0]>,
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
      const { data, error } = await client
        .media(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.media>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMediaMediaIdWatchDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
) {
  return ['media', '/media/{mediaId}/watch_data', toValue(params)] as const
}

export function getMediaMediaIdWatchDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: Parameters<ReturnType<typeof client.media>['watch_data']['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaMediaIdWatchDataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .media(toValue(params))
        .watch_data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaMediaIdWatchDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMediaMediaIdWatchDataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .media(toValue(params))
          .watch_data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collection', '/collection/{collectionId}', toValue(params), keyArgs] as const
}

export function getCollectionCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionCollectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collection(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionCollectionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceRadarrQueryKey() {
  return ['service', '/service/radarr'] as const
}

export function getServiceRadarrQueryOptions(
  options?: Parameters<typeof client.service.radarr.get>[0],
) {
  return {
    queryKey: getServiceRadarrQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service.radarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.radarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
          ReturnType<typeof getServiceRadarrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.radarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceRadarrQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service.radarr.get({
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

export function getServiceRadarrRadarrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service.radarr>[0]>,
) {
  return ['service', '/service/radarr/{radarrId}', toValue(params)] as const
}

export function getServiceRadarrRadarrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service.radarr>[0]>,
  options?: Parameters<ReturnType<typeof client.service.radarr>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceRadarrRadarrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service
        .radarr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.service.radarr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceRadarrRadarrIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServiceRadarrRadarrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service
          .radarr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceSonarrQueryKey() {
  return ['service', '/service/sonarr'] as const
}

export function getServiceSonarrQueryOptions(
  options?: Parameters<typeof client.service.sonarr.get>[0],
) {
  return {
    queryKey: getServiceSonarrQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service.sonarr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.sonarr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
          ReturnType<typeof getServiceSonarrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.sonarr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceSonarrQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service.sonarr.get({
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

export function getServiceSonarrSonarrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr>[0]>,
) {
  return ['service', '/service/sonarr/{sonarrId}', toValue(params)] as const
}

export function getServiceSonarrSonarrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr>[0]>,
  options?: Parameters<ReturnType<typeof client.service.sonarr>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceSonarrSonarrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service
        .sonarr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceSonarrSonarrIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServiceSonarrSonarrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service
          .sonarr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceSonarrLookupTmdbIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr.lookup>[0]>,
) {
  return ['service', '/service/sonarr/lookup/{tmdbId}', toValue(params)] as const
}

export function getServiceSonarrLookupTmdbIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr.lookup>[0]>,
  options?: Parameters<ReturnType<typeof client.service.sonarr.lookup>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceSonarrLookupTmdbIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service.sonarr
        .lookup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.service.sonarr.lookup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceSonarrLookupTmdbIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServiceSonarrLookupTmdbIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service.sonarr
          .lookup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions(options?: Parameters<typeof client.regions.get>[0]) {
  return {
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regions.get({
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

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions(options?: Parameters<typeof client.languages.get>[0]) {
  return {
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.languages.get({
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

export function getStudioStudioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.studio>[0]>,
) {
  return ['studio', '/studio/{studioId}', toValue(params)] as const
}

export function getStudioStudioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.studio>[0]>,
  options?: Parameters<ReturnType<typeof client.studio>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudioStudioIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .studio(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.studio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudioStudioIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudioStudioIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .studio(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworkNetworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.network>[0]>,
) {
  return ['network', '/network/{networkId}', toValue(params)] as const
}

export function getNetworkNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.network>[0]>,
  options?: Parameters<ReturnType<typeof client.network>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworkNetworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .network(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.network>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworkNetworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.network>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNetworkNetworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .network(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresMovieQueryKey(options?: Parameters<typeof client.genres.movie.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/movie', keyArgs] as const
}

export function getGenresMovieQueryOptions(
  options?: Parameters<typeof client.genres.movie.get>[0],
) {
  return {
    queryKey: getGenresMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenresMovie<
  TData = Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.movie.get({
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

export function getGenresTvQueryKey(options?: Parameters<typeof client.genres.tv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres/tv', keyArgs] as const
}

export function getGenresTvQueryOptions(options?: Parameters<typeof client.genres.tv.get>[0]) {
  return {
    queryKey: getGenresTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenresTv<
  TData = Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.tv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.tv.get({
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

export function getBackdropsQueryKey() {
  return ['backdrops', '/backdrops'] as const
}

export function getBackdropsQueryOptions(options?: Parameters<typeof client.backdrops.get>[0]) {
  return {
    queryKey: getBackdropsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backdrops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackdrops<
  TData = Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backdrops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
          ReturnType<typeof getBackdropsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backdrops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackdropsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backdrops.get({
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

export function getIssueQueryKey(options?: Parameters<typeof client.issue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['issue', '/issue', keyArgs] as const
}

export function getIssueQueryOptions(options?: Parameters<typeof client.issue.get>[0]) {
  return {
    queryKey: getIssueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.issue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssue<
  TData = Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
          ReturnType<typeof getIssueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.issue.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.issue.post>[0]
            options?: Parameters<typeof client.issue.post>[1]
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

export function getIssueCountQueryOptions(options?: Parameters<typeof client.issue.count.get>[0]) {
  return {
    queryKey: getIssueCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.issue.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIssueCount<
  TData = Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
          ReturnType<typeof getIssueCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIssueCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.issue.count.get({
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

export function getIssueIssueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
) {
  return ['issue', '/issue/{issueId}', toValue(params)] as const
}

export function getIssueIssueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  options?: Parameters<ReturnType<typeof client.issue>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssueIssueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .issue(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIssueIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueIssueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIssueIssueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .issue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIssueIssueIdMutationKey() {
  return ['issue', '/issue/{issueId}', 'DELETE'] as const
}

export function getDeleteIssueIssueIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>) {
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
      const { data, error } = await client.issue(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIssueIssueId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>) {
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
      const { data, error } = await client.issue(toValue(params)).comment.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>,
) {
  return ['issueComment', '/issueComment/{commentId}', toValue(params)] as const
}

export function getIssueCommentCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>,
  options?: Parameters<ReturnType<typeof client.issueComment>['get']>[0],
) {
  return {
    queryKey: computed(() => getIssueCommentCommentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .issueComment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIssueCommentCommentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIssueCommentCommentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .issueComment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>) {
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
      const { data, error } = await client.issueComment(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>) {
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
      const { data, error } = await client.issueComment(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.issueComment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.issue>>[0]>,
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
      const { data, error } = await client
        .issue(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.issue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.issue>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getKeywordKeywordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.keyword>[0]>,
) {
  return ['keyword', '/keyword/{keywordId}', toValue(params)] as const
}

export function getKeywordKeywordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.keyword>[0]>,
  options?: Parameters<ReturnType<typeof client.keyword>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeywordKeywordIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .keyword(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.keyword>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeywordKeywordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keyword>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeywordKeywordIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .keyword(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWatchprovidersRegionsQueryKey() {
  return ['watchproviders', '/watchproviders/regions'] as const
}

export function getWatchprovidersRegionsQueryOptions(
  options?: Parameters<typeof client.watchproviders.regions.get>[0],
) {
  return {
    queryKey: getWatchprovidersRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watchproviders.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWatchprovidersRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watchproviders.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchprovidersRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watchproviders.regions.get({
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

export function getWatchprovidersMoviesQueryKey(
  options: Parameters<typeof client.watchproviders.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watchproviders', '/watchproviders/movies', keyArgs] as const
}

export function getWatchprovidersMoviesQueryOptions(
  options: Parameters<typeof client.watchproviders.movies.get>[0],
) {
  return {
    queryKey: getWatchprovidersMoviesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watchproviders.movies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWatchprovidersMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchprovidersMoviesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watchproviders.movies.get({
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

export function getWatchprovidersTvQueryKey(
  options: Parameters<typeof client.watchproviders.tv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['watchproviders', '/watchproviders/tv', keyArgs] as const
}

export function getWatchprovidersTvQueryOptions(
  options: Parameters<typeof client.watchproviders.tv.get>[0],
) {
  return {
    queryKey: getWatchprovidersTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.watchproviders.tv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWatchprovidersTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.tv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWatchprovidersTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.watchproviders.tv.get({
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
