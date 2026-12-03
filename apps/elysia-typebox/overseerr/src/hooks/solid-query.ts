import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createStatusAppdata<
  TData = Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.appdata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.appdata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusAppdataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.appdata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusAppdataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsMain<
  TData = Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.main.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsMainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.main.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsMainQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsMain<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.main.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.main.post>[0]
            options?: Parameters<typeof client.settings.main.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsMainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsMainRegenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.main.regenerate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsMainRegenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsPlex<
  TData = Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.plex.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPlexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPlexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsPlex<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.plex.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.plex.post>[0]
            options?: Parameters<typeof client.settings.plex.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsPlexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsPlexLibrary<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.library.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.library.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.library.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPlexLibraryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.library.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPlexLibraryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsPlexSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPlexSyncQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.sync.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPlexSyncQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsPlexSync<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsPlexSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsPlexDevicesServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.devices.servers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPlexDevicesServersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.devices.servers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPlexDevicesServersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsPlexUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.plex.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.plex.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.plex.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPlexUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.plex.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPlexUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsTautulli<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.tautulli.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.tautulli.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsTautulliQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.tautulli.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsTautulliQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsTautulli<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.tautulli.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsTautulliMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.radarr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsRadarrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.radarr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsRadarrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsRadarr<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.radarr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.radarr.post>[0]
            options?: Parameters<typeof client.settings.radarr.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsRadarrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsRadarrTest<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.radarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsRadarrTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutSettingsRadarrRadarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.radarr>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsRadarrRadarrIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteSettingsRadarrRadarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.radarr>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSettingsRadarrRadarrIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsRadarrRadarrIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.settings.radarr>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.radarr>['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsRadarrRadarrIdProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.radarr>['profiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsRadarrRadarrIdProfilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSettingsSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.sonarr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsSonarrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.sonarr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsSonarrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsSonarr<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.sonarr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.sonarr.post>[0]
            options?: Parameters<typeof client.settings.sonarr.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsSonarrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsSonarrTest<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.sonarr.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsSonarrTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutSettingsSonarrSonarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.sonarr>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsSonarrSonarrIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteSettingsSonarrSonarrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.sonarr>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.sonarr>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSettingsSonarrSonarrIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPublicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsInitialize<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.initialize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsInitializeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsJobsJobIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsJobsJobIdRunMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsJobsJobIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.jobs>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsJobsJobIdScheduleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsCache<
  TData = Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.cache.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.cache.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsCacheQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.cache.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsCacheQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsCacheCacheIdFlush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.cache>['flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.cache>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsCacheCacheIdFlushMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsNotificationsEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsNotificationsEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsNotificationsEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsEmailMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsEmailTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.email.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsEmailTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsDiscord<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.discord.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsDiscordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.discord.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsDiscordQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsDiscordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsDiscordTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.discord.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsDiscordTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsLunasea<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.lunasea.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsLunaseaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.lunasea.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsLunaseaQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsLunasea<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsLunaseaMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsLunaseaTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.lunasea.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsLunaseaTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsPushbullet<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushbullet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsPushbulletQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushbullet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsPushbulletQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsPushbullet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsPushbulletMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsPushbulletTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushbullet.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsPushbulletTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsPushover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsPushoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.pushover.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsPushoverQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsPushover<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsPushoverMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsPushoverTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsPushoverTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsPushoverSounds<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.pushover.sounds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsPushoverSoundsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.notifications.pushover.sounds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSettingsNotificationsPushoverSoundsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSettingsNotificationsGotify<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.gotify.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsGotifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.gotify.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsNotificationsGotifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsNotificationsGotify<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsGotifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsGotifyTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.gotify.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsGotifyTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsSlack<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.slack.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsSlackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.slack.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsNotificationsSlackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsNotificationsSlack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsSlackMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsSlackTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.slack.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsSlackTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsTelegram<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.telegram.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsTelegramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.telegram.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsTelegramQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsTelegram<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsTelegramMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsTelegramTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.telegram.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsTelegramTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsWebpush<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webpush.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsWebpushQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webpush.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsWebpushQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsWebpush<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsWebpushMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsWebpushTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webpush.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsWebpushTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsNotificationsWebhook<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.notifications.webhook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsNotificationsWebhookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.notifications.webhook.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsNotificationsWebhookQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsWebhookMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsNotificationsWebhookTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.notifications.webhook.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsNotificationsWebhookTestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsDiscover<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsDiscoverQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsDiscoverQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSettingsDiscover<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsDiscoverMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutSettingsDiscoverSliderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.discover>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsDiscoverSliderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteSettingsDiscoverSliderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.discover>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.discover>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSettingsDiscoverSliderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSettingsDiscoverAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsDiscoverAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSettingsDiscoverReset<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.discover.reset.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.discover.reset.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsDiscoverResetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.discover.reset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsDiscoverResetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSettingsAbout<
  TData = Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.about.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.about.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsAboutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.about.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsAboutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAuthMe<
  TData = Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAuthPlex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.plex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.plex.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.plex.post>[0]
            options?: Parameters<typeof client.auth.plex.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthPlexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAuthLocal<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.local.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.local.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.local.post>[0]
            options?: Parameters<typeof client.auth.local.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthLocalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.logout.post>[0]
            options?: Parameters<typeof client.auth.logout.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAuthResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthResetPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAuthResetPasswordGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['reset-password']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.auth)['reset-password']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthResetPasswordGuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUserImportFromPlex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['import-from-plex']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserImportFromPlexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUserRegisterPushSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.registerPushSubscription.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserRegisterPushSubscriptionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdPushSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['pushSubscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdPushSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['pushSubscriptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdPushSubscriptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUserUserIdPushSubscriptionEndpoint<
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
  params: () => Parameters<typeof client.user>[0],
  params2: () => Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdPushSubscriptionEndpointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdPushSubscriptionEndpointQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteUserUserIdPushSubscriptionEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user>['pushSubscription']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  params2: () => Parameters<ReturnType<typeof client.user>['pushSubscription']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserUserIdPushSubscriptionEndpointMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdRequestsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUserUserIdQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['quota']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdQuotaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['quota']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserUserIdQuotaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUserUserIdWatchlist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watchlist']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdWatchlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watchlist']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdWatchlistQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUserUserIdSettingsMain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdSettingsMainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['main']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdSettingsMainQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUserUserIdSettingsMain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['main']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserUserIdSettingsMainMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdSettingsPassword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdSettingsPasswordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['password']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdSettingsPasswordQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUserUserIdSettingsPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserUserIdSettingsPasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdSettingsNotifications<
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
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdSettingsNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['notifications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdSettingsNotificationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUserUserIdSettingsNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['settings']['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserUserIdSettingsNotificationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdSettingsPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdSettingsPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['settings']['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdSettingsPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUserUserIdSettingsPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['settings']['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserUserIdSettingsPermissionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUserUserIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['watch_data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdWatchDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['watch_data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdWatchDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSearchKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.keyword.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.keyword.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchKeywordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.keyword.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchKeywordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSearchCompany<
  TData = Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.company.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.company.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCompanyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.company.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchCompanyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverMovies<
  TData = Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.discover.movies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverMoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverMoviesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverMoviesGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.movies.genre>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.genre>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverMoviesGenreGenreIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.genre>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverMoviesGenreGenreIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverMoviesLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.movies.language>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverMoviesLanguageLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.language>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverMoviesLanguageLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverMoviesStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.movies.studio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.movies.studio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverMoviesStudioStudioIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.movies.studio>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverMoviesStudioStudioIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverMoviesUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.movies.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverMoviesUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.movies.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverMoviesUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverTv<
  TData = Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.discover.tv.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverTvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverTvLanguageLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.tv.language>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTvLanguageLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.language>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverTvLanguageLanguageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverTvGenreGenreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.tv.genre>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.genre>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTvGenreGenreIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.genre>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverTvGenreGenreIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverTvNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.tv.network>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.tv.network>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTvNetworkNetworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.tv.network>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverTvNetworkNetworkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverTvUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.tv.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTvUpcomingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.tv.upcoming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverTvUpcomingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverKeywordKeywordIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.discover.keyword>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.discover.keyword>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverKeywordKeywordIdMoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discover.keyword>['movies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDiscoverKeywordKeywordIdMoviesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDiscoverGenresliderMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.movie.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverGenresliderMovieQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.movie.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverGenresliderMovieQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverGenresliderTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.genreslider.tv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverGenresliderTvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.genreslider.tv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverGenresliderTvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDiscoverWatchlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.discover.watchlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discover.watchlist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.discover.watchlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDiscoverWatchlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discover.watchlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDiscoverWatchlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRequest<
  TData = Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.request.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRequestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.request.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.request.post>[0]
            options?: Parameters<typeof client.request.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRequestCount<
  TData = Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.request.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.request.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRequestCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.request.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequestCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRequestRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.request>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequestRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.request>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequestRequestIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRequestRequestIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteRequestRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.request>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRequestRequestIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRequestRequestIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.request>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.request>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestRequestIdRetryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRequestRequestIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.request>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.request>[0],
  params2: () => Parameters<ReturnType<typeof client.request>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestRequestIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.movie>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMovieMovieIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMovieMovieIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMovieMovieIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movie>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMovieMovieIdRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMovieMovieIdRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMovieMovieIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movie>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMovieMovieIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMovieMovieIdSimilarQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMovieMovieIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movie>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMovieMovieIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMovieMovieIdRatingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMovieMovieIdRatingscombined<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movie>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movie>['ratingscombined']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMovieMovieIdRatingscombinedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movie>['ratingscombined']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMovieMovieIdRatingscombinedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTvTvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTvTvIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTvTvIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTvTvIdSeasonSeasonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tv>[0],
  params2: () => Parameters<ReturnType<typeof client.tv>['season']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tv>['season']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTvTvIdSeasonSeasonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tv>['season']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTvTvIdSeasonSeasonIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTvTvIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTvTvIdRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTvTvIdRecommendationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTvTvIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTvTvIdSimilarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['similar']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTvTvIdSimilarQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTvTvIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tv>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTvTvIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tv>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTvTvIdRatingsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.person>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.person>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonPersonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonPersonIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPersonPersonIdCombinedCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.person>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.person>['combined_credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPersonPersonIdCombinedCreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.person>['combined_credits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPersonPersonIdCombinedCreditsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMediaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMediaMediaIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMediaMediaIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.media>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.media>[0],
  params2: () => Parameters<ReturnType<typeof client.media>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMediaMediaIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMediaMediaIdWatchData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['watch_data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaMediaIdWatchDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['watch_data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMediaMediaIdWatchDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.collection>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createServiceRadarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.radarr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.service.radarr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServiceRadarrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.radarr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceRadarrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createServiceRadarrRadarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service.radarr>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.radarr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceRadarrRadarrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.radarr>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceRadarrRadarrIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createServiceSonarr<
  TData = Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service.sonarr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.service.sonarr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServiceSonarrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service.sonarr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceSonarrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createServiceSonarrSonarrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service.sonarr>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceSonarrSonarrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceSonarrSonarrIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createServiceSonarrLookupTmdbId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service.sonarr.lookup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service.sonarr.lookup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceSonarrLookupTmdbIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service.sonarr.lookup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceSonarrLookupTmdbIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createStudioStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.studio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.studio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStudioStudioIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.studio>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudioStudioIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createNetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.network>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.network>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.network>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworkNetworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.network>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworkNetworkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGenresMovie<
  TData = Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.movie.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genres.movie.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenresMovieQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.movie.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresMovieQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGenresTv<
  TData = Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.tv.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genres.tv.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenresTvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genres.tv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresTvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBackdrops<
  TData = Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backdrops.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.backdrops.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBackdropsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backdrops.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBackdropsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIssue<
  TData = Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.issue.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIssueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIssueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIssue<
  TError = Exclude<Awaited<ReturnType<typeof client.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.issue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.issue.post>[0]
            options?: Parameters<typeof client.issue.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIssueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIssueCount<
  TData = Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.issue.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.issue.count.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIssueCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.issue.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIssueCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIssueIssueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.issue>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIssueIssueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issue>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIssueIssueIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteIssueIssueId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.issue>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.issue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIssueIssueIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIssueIssueIdComment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issue>['comment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.issue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIssueIssueIdCommentMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIssueCommentCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.issueComment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.issueComment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIssueCommentCommentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.issueComment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIssueCommentCommentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutIssueCommentCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.issueComment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIssueCommentCommentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIssueCommentCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.issueComment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.issueComment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIssueCommentCommentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIssueIssueIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.issue>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.issue>[0],
  params2: () => Parameters<ReturnType<typeof client.issue>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIssueIssueIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.keyword>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.keyword>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeywordKeywordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keyword>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeywordKeywordIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createWatchprovidersRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.regions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.regions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWatchprovidersRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.watchproviders.regions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWatchprovidersRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createWatchprovidersMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.movies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.movies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWatchprovidersMoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.movies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWatchprovidersMoviesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createWatchprovidersTv<
  TData = Extract<
    Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.watchproviders.tv.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.watchproviders.tv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWatchprovidersTvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.watchproviders.tv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWatchprovidersTvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
